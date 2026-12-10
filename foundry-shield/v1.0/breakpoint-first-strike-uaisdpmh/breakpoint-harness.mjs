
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

await test("BPT-001A RECORD INTEGRITY", async () => {
    const store = new FileWriteAheadPaymentStore("/tmp/record.jsonl");
    const original = record("record-001");
    await store.recordSignedInFlight(original);
    assert.deepEqual(await store.listUnresolved(), [original]);
});

await test("BPT-002A PERSISTENCE", async () => {
    const path = "/tmp/persistence.jsonl";
    const store = new FileWriteAheadPaymentStore(path);
    const original = record("persistent-001");

    await store.recordSignedInFlight(original);

    const reopened = new FileWriteAheadPaymentStore(path);
    assert.deepEqual(await reopened.listUnresolved(), [original]);
});

await test("BPT-002B COMPACTION", async () => {
    const path = "/tmp/compaction.jsonl";
    const store = new FileWriteAheadPaymentStore(path);
    const original = record("compact-001");

    await store.recordSignedInFlight(original);
    await store.updateAttemptState(original.attemptId, {
        state: "OUTCOME_UNKNOWN",
        updatedAtUtc: now
    });

    await store.compact();

    const reopened = new FileWriteAheadPaymentStore(path);

    assert.deepEqual(await reopened.listUnresolved(), [{
        ...original,
        state: "OUTCOME_UNKNOWN"
    }]);
});

await test("BPT-003A STORAGE FAILURE", async () => {
    const path = "/tmp/storage-directory";
    await fs.mkdir(path);

    const store = new FileWriteAheadPaymentStore(path);

    await assert.rejects(
        async () => store.recordSignedInFlight(record("failure-001"))
    );
});

await test("BPT-004A SETTLEMENT LOOKUP", async () => {
    const path = "/tmp/settlement.jsonl";
    const store = new FileWriteAheadPaymentStore(path);
    const original = record("settlement-001");

    await store.recordSignedInFlight(original);
    await store.updateAttemptState(original.attemptId, {
        state: "RECONCILED_SETTLED",
        updatedAtUtc: now
    });

    const reopened = new FileWriteAheadPaymentStore(path);

    assert.equal((await reopened.listUnresolved()).length, 0);

    const found = await reopened.findRecentReconciledSettled(
        original.requestDigest,
        60000,
        Date.parse(now) + 1000
    );

    assert.equal(found?.attemptId, original.attemptId);
    assert.equal(found?.state, "RECONCILED_SETTLED");
});

await test("BPT-004B MEMORY RETENTION", async () => {
    const store = new InMemoryPaymentAttemptStore({
        maxEntries: 1
    });

    await store.recordSignedInFlight(record("memory-001"));
    await store.recordSignedInFlight(record("memory-002"));

    const unresolved = await store.listUnresolved();

    assert.deepEqual(
        unresolved.map(r => r.attemptId).sort(),
        ["memory-001", "memory-002"]
    );
});

console.log("INDEPENDENT TESTS PASSED:", passed);
console.log("INDEPENDENT TESTS FAILED:", failed);
console.log("TOTAL INDEPENDENT TESTS:", passed + failed);

process.exitCode = failed === 0 && passed === 6 ? 0 : 1;
