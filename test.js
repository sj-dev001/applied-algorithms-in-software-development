const dijkstra = require('./dijkstra');

const graph = {
  A: { B: 4, C: 2 },
  B: { A: 4, C: 5, D: 10 },
  C: { A: 2, B: 5, D: 3 },
  D: { B: 10, C: 3 },
};

const result = dijkstra(graph, 'A');

console.log('Result:', JSON.stringify(result));

const expected = { A: 0, B: 4, C: 2, D: 5 };
let pass = true;
for (const key of Object.keys(expected)) {
  if (result[key] !== expected[key]) {
    console.error(`FAIL: ${key} expected ${expected[key]} got ${result[key]}`);
    pass = false;
  }
}

if (pass) {
  console.log('All tests passed!');
  process.exit(0);
} else {
  process.exit(1);
}
