import {makePlugin, type Player} from '@motion-canvas/core';

let resolvePlayer: (player: Player) => void;

export const playerPromise = new Promise<Player>(resolve => {
  resolvePlayer = resolve;
});

export default makePlugin({
  name: 'react-bridge',
  player(player) {
    resolvePlayer(player);
  },
});
