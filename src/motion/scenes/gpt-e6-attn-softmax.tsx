/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();
  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>Attn Softmax</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Scores → Weights</Txt>);

  yield* beginSlide('gpt-e6-attn-softmax:scores');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e6-attn-softmax:softmax');
  yield* step().text('Apply Softmax', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e6-attn-softmax:weights');
  yield* step().text('Attention Weights', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e6-attn-softmax:visualize');
  yield* step().text('Heatmap Visualization', 0.3);
  yield* waitFor(0.5);
});
