/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();

  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>Softmax</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Logits → Probabilities</Txt>);

  yield* beginSlide('gpt-d2-softmax:logits');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-d2-softmax:subtract-max');
  yield* step().text('Subtract max (stability)', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-d2-softmax:exp');
  yield* step().text('Exponentiate', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-d2-softmax:normalize');
  yield* step().text('Normalize to sum=1', 0.3);
  yield* waitFor(0.5);
});
