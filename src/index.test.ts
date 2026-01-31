import { Sorter } from "./index";
import { describe, it, expect } from "@jest/globals";

type TestCase = {
  name: string;
  collection_1: number[];
  collection_2: number[];
  collection_3: number[];
  expected: number[];
};

const sorter = new Sorter();
const testCases: TestCase[] = [
  {
    name: "test case overlapping numbers in different arrays",
    collection_1: [1, 4, 7],
    collection_2: [2, 5, 8],
    collection_3: [9, 6, 3, 0],
    expected: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  },
  {
    name: "test case min to max and duplicates",
    collection_1: [1, 3, 3, 7],
    collection_2: [8, 9, 10, 15],
    collection_3: [25, 20, 15],
    expected: [1, 3, 3, 7, 8, 9, 10, 15, 15, 20, 25],
  },
  {
    name: "test case max to min",
    collection_1: [101, 104, 107],
    collection_2: [40, 50, 80, 100],
    collection_3: [25, 20, 15],
    expected: [15, 20, 25, 40, 50, 80, 100, 101, 104, 107],
  },
  {
    name: "test case with single elements",
    collection_1: [3],
    collection_2: [2],
    collection_3: [1],
    expected: [1, 2, 3],
  },
  {
    name: "test case with first array empty",
    collection_1: [],
    collection_2: [2, 5, 8],
    collection_3: [9, 6, 3, 0],
    expected: [0, 2, 3, 5, 6, 8, 9],
  },
  {
    name: "test case with second array empty",
    collection_1: [1, 3, 3, 7],
    collection_2: [],
    collection_3: [25, 20, 15],
    expected: [1, 3, 3, 7, 15, 20, 25],
  },
  {
    name: "test case with third array empty",
    collection_1: [101, 104, 107],
    collection_2: [40, 50, 80, 100],
    collection_3: [],
    expected: [40, 50, 80, 100, 101, 104, 107],
  },
  {
    name: "test case with all arrays empty",
    collection_1: [],
    collection_2: [],
    collection_3: [],
    expected: [],
  },
  // provide other cases as needed
];

describe("merge function", () => {
  it.each(testCases)(
    "merges test $name",
    ({ collection_1, collection_2, collection_3, expected }) => {
      expect(sorter.merge(collection_1, collection_2, collection_3)).toEqual(
        expected,
      );
    },
  );
});
