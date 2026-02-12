/** @jsxImportSource @motion-canvas/2d */
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {beginSlide, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();

  view.add(<Txt ref={title} y={-50} fontSize={50} fill={'#58a6ff'} fontWeight={700} opacity={0}>Value Class</Txt>);
  view.add(<Txt ref={subtitle} y={50} fontSize={30} fill={'#8b949e'} opacity={0}>Autograd Engine</Txt>);

  yield* beginSlide('gpt-b1-value:create');
  yield* title().opacity(1, 0.5);
  yield* subtitle().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-b1-value:forward');
  yield* subtitle().text('Forward Pass: Build Graph', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-b1-value:topo-sort');
  yield* subtitle().text('Topological Sort', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-b1-value:backward');
  yield* subtitle().text('Backward: Chain Rule', 0.3);
  yield* waitFor(0.5);

  yield* beginSlide('gpt-b1-value:gradients');
  yield* subtitle().text('✓ Gradients Computed', 0.3);
  yield* waitFor(0.5);
});
