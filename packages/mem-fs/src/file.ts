import type fs from 'node:fs';

/**
 * The file of the store: a vinyl `File`, which `loadFile()` gives, typed here so that the
 * types of mem-fs don't need the types of vinyl.
 */
export interface MemFsFile {
  contents: Buffer | NodeJS.ReadableStream | null;
  cwd: string;
  base: string;
  path: string;
  readonly history: readonly string[];
  relative: string;
  dirname: string;
  basename: string;
  stem: string;
  extname: string;
  symlink: string | null;
  stat: fs.Stats | null;
  // Like vinyl, a file takes any custom property.
  // oxlint-disable-next-line typescript/no-explicit-any
  [customProperty: string]: any;
  isBuffer: () => this is MemFsFile & { contents: Buffer };
  isStream: () => this is MemFsFile & { contents: NodeJS.ReadableStream };
  isNull: () => this is MemFsFile & { contents: null };
  isDirectory: () => this is MemFsFile & { contents: null };
  isSymbolic: () => this is MemFsFile & { contents: null };
  clone: (options?: { contents?: boolean; deep?: boolean } | boolean) => this;
  inspect: () => string;
  pipe: <T extends NodeJS.WritableStream>(stream: T, options?: { end?: boolean }) => T;
}
