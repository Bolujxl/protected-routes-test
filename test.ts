const numbers: number[] = [1.2, 3, 4, 5]

// you must define the data types of function arguments and return values
function findIndexOf(arr: number[], target: number): number {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i
        }
    }
    return -1
}

// implicit any -- allows any data type to be attached
const anyNumbers = [1, "hello", true]

anyNumbers.push(3)
anyNumbers.push("hello")
anyNumbers.push(true)
