export function arraySorting(data) {
    return data
        .split(',')
        .map(Number)
        .sort((a, b) => a - b)
        .join(',');
}

export function arrayFiltering(data) {
    return data.filter((element) => element <= 100);
}

export function arrayPushing(array1, array2) {
    return array1.flatMap((element, index) => [element, array2[index]]);
}
