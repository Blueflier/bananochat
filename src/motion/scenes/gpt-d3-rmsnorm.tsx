/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();
  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>RMSNorm</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Normalization</Txt>);

  yield* beginSlide('gpt-d3-rmsnorm:input');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-d3-rmsnorm:mean-square');
  yield* step().text('Mean of Squares', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-d3-rmsnorm:scale');
  yield* step().text('Compute Scale Factor', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-d3-rmsnorm:normalize');
  yield* step().text('Scale Each Element', 0.3);
  yield* waitFor(0.5);
});
