function chunkArrayInGroups(arr, size) {
  const result = [];
  
  // Loop through the array, incrementing by the chunk size each time
  for (let i = 0; i < arr.length; i += size) {
    // Slice out a chunk from the current index to (index + size)
    // push it into our result array
    result.push(arr.slice(i, i + size));
  }
  
  return result;
}

// Example usage:
console.log(chunkArrayInGroups(["a", "b", "c", "d"], 2)); // [["a", "b"], ["c", "d"]]
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5], 4));   // [[0, 1, 2, 3], [4, 5]]
