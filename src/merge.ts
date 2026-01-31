import { Sorter } from ".";

const sorter = new Sorter();
const result = sorter.merge([1, 4, 7], [2, 5, 8], [9, 6, 3, 0]);
console.log("sorted collection : ", result);
