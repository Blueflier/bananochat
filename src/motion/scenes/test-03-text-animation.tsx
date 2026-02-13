/** @jsxImportSource @motion-canvas/2d */
import {makeScene2D, Txt} from '@motion-canvas/2d';
import {createRef, beginSlide} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const text = createRef<Txt>();

  view.add(
    <Txt
      ref={text}
      fontSize={60}
      fill="#ffffff"
      fontFamily="monospace"
      text=""
    />
  );

  yield* beginSlide('test03:slide1');

  // Slide 2: Text types in
  yield* text().text('Hello, Motion Canvas!', 1.5);
  yield* beginSlide('test03:slide2');

  // Slide 3: Text changes color
  yield* text().fill('#4ecdc4', 0.5);
  yield* beginSlide('test03:slide3');
});
