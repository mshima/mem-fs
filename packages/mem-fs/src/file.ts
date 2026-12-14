import type fs from 'node:fs';

/**
 * The file of the store, with the members mem-fs and mem-fs-editor use. `loadFile()` gives
 * a vinyl `File`, typed here so that the types of mem-fs don't need the types of vinyl.
 */
export interface MemFsFile {
  path: string;
  contents: Buffer | null;
  stat: fs.Stats | null;
}
