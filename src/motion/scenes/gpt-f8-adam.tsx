/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();
  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>Adam Optimizer</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Adaptive Moments</Txt>);

  yield* beginSlide('gpt-f8-adam:gradient');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-f8-adam:first-moment');
  yield* step().text('First Moment (Momentum)', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-f8-adam:second-moment');
  yield* step().text('Second Moment (Variance)', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-f8-adam:bias-correct');
  yield* step().text('Bias Correction', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-f8-adam:update');
  yield* step().text('Update Parameter', 0.3);
  yield* waitFor(0.5);
});
