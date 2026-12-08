import path from "node:path";

/**
 * Resolve a user-supplied file path inside a repository working tree.
 * Rejects paths that escape the repository, point at the repository root,
 * or touch the `.git` directory (writing hooks/config there would allow
 * code execution on the next git command).
 */
export function resolveRepositoryFilePath(repoPath: string, filePath: string) {
  const rootDir = path.resolve(repoPath);
  const absoluteFilePath = path.resolve(rootDir, filePath);
  if (!absoluteFilePath.startsWith(rootDir + path.sep)) {
    throw new Error("Invalid file path: outside repository");
  }
  const firstSegment = path.relative(rootDir, absoluteFilePath).split(path.sep)[0];
  if (firstSegment.toLowerCase() === ".git") {
    throw new Error("Invalid file path: .git is not writable");
  }
  return absoluteFilePath;
}
