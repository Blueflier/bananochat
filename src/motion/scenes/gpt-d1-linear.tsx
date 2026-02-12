/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();

  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>Linear</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Matrix × Vector</Txt>);

  yield* beginSlide('gpt-d1-linear:setup');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-d1-linear:weights');
  yield* step().text('Weight Matrix W', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-d1-linear:multiply');
  yield* step().text('Compute W @ x', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-d1-linear:result');
  yield* step().text('Output Vector', 0.3);
  yield* waitFor(0.5);
});
