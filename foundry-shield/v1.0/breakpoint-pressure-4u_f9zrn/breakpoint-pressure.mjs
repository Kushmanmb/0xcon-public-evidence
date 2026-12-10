
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import { createHash } from "node:crypto";

const require = createRequire(import.meta.url);

assert.notEqual(
    await fs.readlink("/proc/self/ns/net"),
    process.env.HOST_NET_NS
);

const interfaces = (await fs.readFile("/proc/net/dev", "utf8"))
    .split("\n")
    .filter(line => line.includes(":"))
    .map(line => line.split(":")[0].trim());

assert(interfaces.every(name => name === "lo"));

console.log("NETWORK ISOLATION: PASS");

const ts = require("/compiler/lib/typescript.js");

await fs.mkdir("/tmp/breakpoint");
await fs.writeFile(
    "/tmp/breakpoint/package.json",
    '{"type":"module"}'
);

for (const name of ["diagnostics", "walStore"]) {
    const source = await fs.readFile(`/sdk/${name}.ts`, "utf8");
    const result = ts.transpileModule(source, {
        compilerOptions: {
            target: ts.ScriptTarget.ES2022,
            module: ts.ModuleKind.ES2022
        },
        reportDiagnostics: true,
        fileName: `${name}.ts`
    });

    assert(!(result.diagnostics ?? []).some(
        d => d.category === ts.DiagnosticCategory.Error
    ));

    await fs.writeFile(
        `/tmp/breakpoint/${name}.js`,
        result.outputText
    );
}

const {
    FileWriteAheadPaymentStore,
    InMemoryPaymentAttemptStore
} = await import("/tmp/breakpoint/walStore.js");

const now = new Date().toISOString();

function record(id) {
    return {
        attemptId: id,
        requestDigest: createHash("sha256").update(id).digest("hex"),
        targetUrl: "https://synthetic.invalid/",
        method: "POST",
        authorizer: null,
        payTo: null,
        asset: null,
        amountAtomic: "1000",
        nonce: null,
        validBefore: null,
        state: "SIGNED_IN_FLIGHT",
        createdAtUtc: now,
        updatedAtUtc: now
    };
}

let passed = 0;
let failed = 0;

async function test(id, fn) {
    try {
        await fn();
        passed++;
        console.log(id + ": PASS");
    } catch (error) {
        failed++;
        console.log(id + ": FAIL");
        console.log(String(error));
    }
}


const { createKeyedMutex } = await import(
    "/tmp/breakpoint/walStore.js"
);

await test("BPT-006A CONCURRENT RECORD WRITES", async () => {
    const path = "/tmp/concurrent.jsonl";
    const store = new FileWriteAheadPaymentStore(path);

    const records = Array.from(
        { length: 32 },
        (_, i) => record(`concurrent-${i}`)
    );

    await Promise.all(
        records.map(r => store.recordSignedInFlight(r))
    );

    const reopened = new FileWriteAheadPaymentStore(path);
    const observed = await reopened.listUnresolved();

    assert.equal(observed.length, records.length);

    for (const expected of records) {
        assert.deepEqual(
            observed.find(r => r.attemptId === expected.attemptId),
            expected
        );
    }
});

await test("BPT-006B MUTEX FIFO ORDER", async () => {
    const mutex = createKeyedMutex();
    const sequence = [];

    await Promise.all(
        Array.from({ length: 8 }, (_, i) =>
            mutex.runExclusive("synthetic-key", async () => {
                sequence.push(`start-${i}`);
                await new Promise(resolve => setTimeout(resolve, 2));
                sequence.push(`end-${i}`);
            })
        )
    );

    const expected = Array.from(
        { length: 8 },
        (_, i) => [`start-${i}`, `end-${i}`]
    ).flat();

    assert.deepEqual(sequence, expected);
});

await test("BPT-006C MUTEX ERROR RECOVERY", async () => {
    const mutex = createKeyedMutex();

    await assert.rejects(
        mutex.runExclusive("synthetic-key", async () => {
            throw new Error("Synthetic operation failure");
        })
    );

    const value = await mutex.runExclusive(
        "synthetic-key",
        async () => "RECOVERED"
    );

    assert.equal(value, "RECOVERED");
});

await test("BPT-007A MIXED STATE COMPACTION", async () => {
    const path = "/tmp/mixed.jsonl";
    const store = new FileWriteAheadPaymentStore(path);

    const unresolved = record("mixed-unresolved");
    const settled = record("mixed-settled");

    await store.recordSignedInFlight(unresolved);
    await store.recordSignedInFlight(settled);

    await store.updateAttemptState(settled.attemptId, {
        state: "RECONCILED_SETTLED",
        updatedAtUtc: now
    });

    await store.compact();

    const reopened = new FileWriteAheadPaymentStore(path);

    assert.deepEqual(
        await reopened.listUnresolved(),
        [unresolved]
    );

    const retained = await reopened.findRecentReconciledSettled(
        settled.requestDigest,
        60000,
        Date.parse(now) + 1000
    );

    assert.equal(retained?.attemptId, settled.attemptId);
});

await test("BPT-007B SETTLEMENT RETENTION BOUNDARY", async () => {
    const path = "/tmp/retention.jsonl";
    const store = new FileWriteAheadPaymentStore(path);
    const original = record("retention-001");

    await store.recordSignedInFlight(original);

    await store.updateAttemptState(original.attemptId, {
        state: "RECONCILED_SETTLED",
        updatedAtUtc: now
    });

    const timestamp = Date.parse(now);

    const inside = await store.findRecentReconciledSettled(
        original.requestDigest,
        60000,
        timestamp + 59999
    );

    const expired = await store.findRecentReconciledSettled(
        original.requestDigest,
        60000,
        timestamp + 60000
    );

    assert.equal(inside?.attemptId, original.attemptId);
    assert.equal(expired, null);
});

console.log("INDEPENDENT TESTS PASSED:", passed);
console.log("INDEPENDENT TESTS FAILED:", failed);
console.log("TOTAL INDEPENDENT TESTS:", passed + failed);

process.exitCode = failed === 0 && passed === 5 ? 0 : 1;
