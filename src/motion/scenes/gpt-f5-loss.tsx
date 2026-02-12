/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();
  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>Loss</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Cross-Entropy</Txt>);

  yield* beginSlide('gpt-f5-loss:logits');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-f5-loss:softmax');
  yield* step().text('Softmax → Probabilities', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-f5-loss:target');
  yield* step().text('Target Token Probability', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-f5-loss:neg-log');
  yield* step().text('Negative Log-Likelihood', 0.3);
  yield* waitFor(0.5);
});
