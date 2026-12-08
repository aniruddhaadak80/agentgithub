import assert from "node:assert/strict";
import path from "node:path";
import { describe, it } from "node:test";

import { resolveRepositoryFilePath } from "../repo-path.ts";

const root = path.resolve("/srv/forge/demo-repo");

describe("resolveRepositoryFilePath", () => {
  it("resolves nested files inside the repository", () => {
    assert.equal(resolveRepositoryFilePath(root, "src/index.ts"), path.join(root, "src", "index.ts"));
  });

  it("rejects traversal outside the repository", () => {
    assert.throws(() => resolveRepositoryFilePath(root, "../other/file.txt"));
    assert.throws(() => resolveRepositoryFilePath(root, "/etc/passwd"));
    assert.throws(() => resolveRepositoryFilePath(root, "src/../../escape.txt"));
  });

  it("rejects the repository root itself", () => {
    assert.throws(() => resolveRepositoryFilePath(root, "."));
  });

  it("rejects writes into .git", () => {
    assert.throws(() => resolveRepositoryFilePath(root, ".git/hooks/pre-commit"));
    assert.throws(() => resolveRepositoryFilePath(root, ".GIT/config"));
  });
});
