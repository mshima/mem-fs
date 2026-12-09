import { describe, it, expectTypeOf } from 'vitest';
import type { Store as StoreOf4 } from 'mem-fs-4';
import type { Store as StoreOf5 } from 'mem-fs-5';
import type { Store as CurrentStore } from 'mem-fs';
import type { FileTransform, Store } from '../src/index.ts';

type TestFile = { path: string; contents: Buffer | null };

// Checked by `yarn tsc`: a tool typed with `Store` is given the store of its
// host, of any of these versions.
describe('the store type', () => {
  it('is the store of mem-fs 4', () => {
    expectTypeOf<StoreOf4<TestFile>>().toExtend<Store<TestFile>>();
  });

  it('is the store of mem-fs 5', () => {
    expectTypeOf<StoreOf5<TestFile>>().toExtend<Store<TestFile>>();
  });

  it('is the store of this repository', () => {
    expectTypeOf<CurrentStore<TestFile>>().toExtend<Store<TestFile>>();
  });

  it('takes the transforms of this package in its pipeline', () => {
    expectTypeOf<FileTransform<TestFile>>().toExtend<
      Parameters<Store<TestFile>['pipeline']>[1]
    >();
  });
});
