const { mergeTimeRanges } = require('./NodeJsModule.js');

console.log('\n');

const ranges= [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold= 200;

const result1 = mergeTimeRanges(ranges, threshold);
console.log('Input:', JSON.stringify(ranges));
console.log('Output:  ', JSON.stringify(result1));

console.log('\n');