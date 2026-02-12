/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();
  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>Generation</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Autoregressive</Txt>);

  yield* beginSlide('gpt-g2-generation:start');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-g2-generation:forward');
  yield* step().text('Forward Pass', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-g2-generation:sample');
  yield* step().text('Sample Next Token', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-g2-generation:append');
  yield* step().text('Append to Sequence', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-g2-generation:repeat');
  yield* step().text('Repeat Until Done', 0.3);
  yield* waitFor(0.5);
});
