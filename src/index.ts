interface Sortable {
  merge(
    collection1: number[],
    collection2: number[],
    collection3: number[],
  ): number[];
}

export class Sorter implements Sortable {
  merge(
    collection1: number[],
    collection2: number[],
    collection3: number[],
  ): number[] {
    const result: number[] = [];
    let i = 0,
      j = 0,
      k = collection3.length - 1;

    const totalLength =
      collection1.length + collection2.length + collection3.length;

    while (result.length < totalLength) {
      const item1 = collection1[i];
      const item2 = collection2[j];
      const item3 = collection3[k];

      const val1 = item1 !== undefined ? item1 : Infinity;
      const val2 = item2 !== undefined ? item2 : Infinity;
      const val3 = item3 !== undefined ? item3 : Infinity;

      if (val1 <= val2 && val1 <= val3) {
        result.push(val1);
        i++;
      } else if (val2 <= val1 && val2 <= val3) {
        result.push(val2);
        j++;
      } else {
        result.push(val3);
        k--;
      }
    }
    return result;
  }
}
