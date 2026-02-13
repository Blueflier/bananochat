/** @jsxImportSource @motion-canvas/2d */
import {makeScene2D, Circle, Rect} from '@motion-canvas/2d';
import {createRef, beginSlide} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  view.fill('#f0f0f0'); // Light gray background

  const circle = createRef<Circle>();

  view.add(
    <Circle
      ref={circle}
      x={0}
      y={0}
      size={400}
      fill="#ff0000" // Bright red
      lineWidth={8}
      stroke="#000000"
    />
  );

  yield* beginSlide('test02:slide1');

  // Slide 2: Circle turns green
  yield* circle().fill('#00ff00', 0.5);
  yield* beginSlide('test02:slide2');

  // Slide 3: Circle turns blue
  yield* circle().fill('#0000ff', 0.5);
  yield* beginSlide('test02:slide3');
});
