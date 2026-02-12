/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();
  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>Attention Scores</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Q·K / √d</Txt>);

  yield* beginSlide('gpt-e5-attn-scores:setup');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e5-attn-scores:dot-product');
  yield* step().text('Dot Product Q·K', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e5-attn-scores:scale');
  yield* step().text('Scale by √d', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e5-attn-scores:scores');
  yield* step().text('Attention Logits', 0.3);
  yield* waitFor(0.5);
});
