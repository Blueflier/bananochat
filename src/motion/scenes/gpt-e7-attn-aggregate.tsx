/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();
  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>Value Aggregation</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Weighted Sum</Txt>);

  yield* beginSlide('gpt-e7-attn-aggregate:weights');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e7-attn-aggregate:values');
  yield* step().text('Value Vectors', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e7-attn-aggregate:weighted-sum');
  yield* step().text('Compute Weighted Sum', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e7-attn-aggregate:output');
  yield* step().text('Head Output', 0.3);
  yield* waitFor(0.5);
});
