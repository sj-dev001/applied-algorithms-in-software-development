# Dijkstra's Algorithm in JavaScript

An implementation of Dijkstra's shortest-path algorithm for weighted graphs.

## Usage

```js
const dijkstra = require('./dijkstra');

const graph = {
  A: { B: 4, C: 2 },
  B: { A: 4, C: 5, D: 10 },
  C: { A: 2, B: 5, D: 3 },
  D: { B: 10, C: 3 },
};

console.log(dijkstra(graph, 'A'));
// { A: 0, B: 4, C: 2, D: 5 }
```

## How It Works

1. Initialize all distances to `Infinity`, except the start vertex (distance `0`).
2. Repeatedly select the unvisited vertex with the smallest distance.
3. For each neighbor, calculate a tentative distance and update if it is shorter.
4. Mark the current vertex as visited and repeat until all reachable vertices are processed.

## API

### `dijkstra(graph, start)`

- `graph` — An object where each key is a vertex label and the value is an object of neighbor → weight pairs.
- `start` — The source vertex.
- Returns an object mapping each vertex to its shortest distance from `start`.
