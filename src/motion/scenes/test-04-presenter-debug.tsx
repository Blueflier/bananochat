/** @jsxImportSource @motion-canvas/2d */
import {makeScene2D, Txt, Rect} from '@motion-canvas/2d';
import {createRef, beginSlide} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const slideInfo = createRef<Txt>();
  const box = createRef<Rect>();

  view.add(
    <>
      <Txt
        ref={title}
        y={-200}
        fontSize={50}
        fill="#ffffff"
        fontFamily="monospace"
        text="Presenter Debug Test"
      />
      <Rect
        ref={box}
        size={[400, 200]}
        fill="#2d3142"
        radius={10}
      />
      <Txt
        ref={slideInfo}
        fontSize={30}
        fill="#4ecdc4"
        fontFamily="monospace"
        text="Slide 1"
      />
    </>
  );

  console.log('[test-04] Scene initialized');
  yield* beginSlide('test04:slide1');

  console.log('[test-04] Moving to slide 2');
  yield* slideInfo().text('Slide 2', 0.3);
  yield* box().fill('#45b7d1', 0.5);
  yield* beginSlide('test04:slide2');

  console.log('[test-04] Moving to slide 3');
  yield* slideInfo().text('Slide 3', 0.3);
  yield* box().fill('#ff6b6b', 0.5);
  yield* beginSlide('test04:slide3');

  console.log('[test-04] Moving to slide 4');
  yield* slideInfo().text('Slide 4', 0.3);
  yield* box().fill('#f7b731', 0.5);
  yield* beginSlide('test04:slide4');

  console.log('[test-04] Scene complete');
});
