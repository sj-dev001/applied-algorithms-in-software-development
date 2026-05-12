function dijkstra(graph, start) {
  const distances = {};
  const visited = {};
  const vertices = Object.keys(graph);

  for (const vertex of vertices) {
    distances[vertex] = Infinity;
  }
  distances[start] = 0;

  while (vertices.length > 0) {
    vertices.sort((a, b) => distances[a] - distances[b]);
    const current = vertices.shift();

    if (distances[current] === Infinity) break;

    visited[current] = true;

    const neighbors = graph[current];
    for (const neighbor in neighbors) {
      if (visited[neighbor]) continue;
      const newDist = distances[current] + neighbors[neighbor];
      if (newDist < distances[neighbor]) {
        distances[neighbor] = newDist;
      }
    }
  }

  return distances;
}

module.exports = dijkstra;
