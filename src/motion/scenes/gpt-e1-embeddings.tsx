/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const step = createRef<Txt>();
  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>Embeddings</Txt>);
  view.add(<Txt ref={step} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Token + Position</Txt>);

  yield* beginSlide('gpt-e1-embeddings:token-id');
  yield* title().opacity(1, 0.5);
  yield* step().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e1-embeddings:tok-lookup');
  yield* step().text('Token Embedding Lookup', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e1-embeddings:pos-lookup');
  yield* step().text('Position Embedding', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-e1-embeddings:add');
  yield* step().text('Element-wise Addition', 0.3);
  yield* waitFor(0.5);
});
