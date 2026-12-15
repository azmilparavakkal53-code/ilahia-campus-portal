'use strict';
importScripts('/assets/campus-chess-engine.js');
self.onmessage = event => {
  const { position, timeMs, maxDepth } = event.data || {};
  try {
    const result = self.CampusChessEngine.findBestMove(position, { timeMs, maxDepth });
    self.postMessage({ move: result.move, depth: result.depth, nodes: result.nodes });
  } catch (error) {
    self.postMessage({ error: error && error.message ? error.message : 'Chess search failed.' });
  }
};
