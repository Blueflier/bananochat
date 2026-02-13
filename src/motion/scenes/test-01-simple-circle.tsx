/** @jsxImportSource @motion-canvas/2d */
import {makeScene2D, Circle} from '@motion-canvas/2d';
import {createRef, beginSlide, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  view.fill('#ffffff'); // White background

  const circle = createRef<Circle>();

  view.add(
    <Circle
      ref={circle}
      x={0}
      y={0}
      size={300}
      fill="#00ff00"  // Bright green
      stroke="#ff0000" // Red border
      lineWidth={10}
    />
  );

  yield* beginSlide('test01:slide1');

  // Pulse animation
  yield* circle().scale(1.2, 0.5).to(1, 0.5);
  yield* waitFor(0.5);
});
