import { describe, it } from "bun:test";
import { access } from "node:fs/promises";
import { accessSync } from "node:fs";
import { mkdtempSync, rmSync } from "node:fs";

describe("fs.promises.access resolves undefined", () => {
  it("fs.promises.access resolves undefined on a file that exists", async () => {
    const tmp = mkdtempSync("bun-test-fs-access-");
    try {
      const result = await access(tmp);
      // Node fulfills with undefined; bun currently fulfills with null.
      if (result === null) {
        throw new Error("fs.promises.access resolved null instead of undefined");
      }
      if (result !== undefined) {
        throw new Error("fs.promises.access resolved " + JSON.stringify(result) + " instead of undefined");
      }
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("fs.accessSync returns undefined on a file that exists", () => {
    const tmp = mkdtempSync("bun-test-fs-access-");
    try {
      const result = accessSync(tmp);
      if (result === null) {
        throw new Error("fs.accessSync returned null instead of undefined");
      }
      if (result !== undefined) {
        throw new Error("fs.accessSync returned " + JSON.stringify(result) + " instead of undefined");
      }
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });
});
