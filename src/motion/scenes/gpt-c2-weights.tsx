/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();

  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>Weight Init</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Model Parameters</Txt>);

  yield* beginSlide('gpt-c2-weights:config');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-c2-weights:embeddings');
  yield* step().text('Token & Position Embeddings', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-c2-weights:attention');
  yield* step().text('Attention Weights (Q, K, V, O)', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-c2-weights:mlp');
  yield* step().text('MLP Weights (fc1, fc2)', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-c2-weights:lm-head');
  yield* step().text('Language Model Head', 0.3);
  yield* waitFor(0.5);
});
