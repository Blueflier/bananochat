/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();
  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>MLP Block</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Feed-Forward</Txt>);

  yield* beginSlide('gpt-e11-mlp:input');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e11-mlp:expand');
  yield* step().text('Expand 4x (fc1)', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e11-mlp:relu');
  yield* step().text('ReLU Activation', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e11-mlp:project');
  yield* step().text('Project Back (fc2)', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e11-mlp:residual');
  yield* step().text('+ Residual Connection', 0.3);
  yield* waitFor(0.5);
});
