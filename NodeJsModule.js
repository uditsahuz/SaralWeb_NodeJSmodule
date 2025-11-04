const mergeTimeRanges = (ranges, threshold) => {
  if (ranges.length === 0) return [];

  ranges.sort((a, b) => a[0] - b[0]);

  let merged = [];
  let currentStart = ranges[0][0];
  let currentEnd = ranges[0][1];

  for (let i = 1; i < ranges.length; i++) {

    let [start, end] = ranges[i];

    if (start <= currentEnd + threshold) {
      currentEnd = Math.max(currentEnd, end);
    } else {
      merged.push([currentStart, currentEnd]);
      currentStart = start;
      currentEnd = end;
    }
  }
  merged.push([currentStart, currentEnd]);
  return merged;
};
module.exports = { mergeTimeRanges };
