/** @jsxImportSource @motion-canvas/2d */
import {Rect, Txt, Circle, Line, makeScene2D} from '@motion-canvas/2d';
import {all, beginSlide, createRef, waitFor, Vector2} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();

  // Character grid refs
  const charRefs: any[] = [];
  const chars = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];

  view.add(
    <Txt
      ref={title}
      y={-400}
      fontSize={50}
      fill={'#58a6ff'}
      fontWeight={700}
      opacity={0}
    >
      Tokenization
    </Txt>,
  );

  view.add(
    <Txt
      ref={subtitle}
      y={-330}
      fontSize={24}
      fill={'#8b949e'}
      opacity={0}
    >
      Converting text to discrete token IDs
    </Txt>,
  );

  // Step 0: Load dataset
  yield* beginSlide('gpt-a2-tokenization:load-docs');
  yield* all(
    title().opacity(1, 0.5),
    subtitle().opacity(1, 0.5),
  );
  yield* waitFor(0.5);

  // Step 1: Build character vocabulary
  yield* beginSlide('gpt-a2-tokenization:build-vocab');
  yield* subtitle().text('Build character vocabulary from dataset', 0.3);

  // Show characters appearing
  for (let i = 0; i < chars.length; i++) {
    const charBox = createRef<Rect>();
    const charTxt = createRef<Txt>();
    charRefs.push({box: charBox, txt: charTxt});

    view.add(
      <Rect
        ref={charBox}
        x={-350 + i * 80}
        y={-100}
        width={60}
        height={60}
        fill={'#21262d'}
        stroke={'#30363d'}
        lineWidth={2}
        radius={8}
        opacity={0}
        scale={0}
      >
        <Txt
          ref={charTxt}
          fontSize={28}
          fill={'#c9d1d9'}
          fontWeight={600}
        >
          {chars[i]}
        </Txt>
      </Rect>,
    );

    yield* all(
      charBox().opacity(1, 0.2),
      charBox().scale(1, 0.2),
    );
    yield* waitFor(0.05);
  }

  yield* waitFor(0.3);

  // Step 2: Add BOS token
  yield* beginSlide('gpt-a2-tokenization:add-bos');
  yield* subtitle().text('Add BOS (Beginning of Sequence) special token', 0.3);

  const bosBox = createRef<Rect>();
  const bosTxt = createRef<Txt>();

  view.add(
    <Rect
      ref={bosBox}
      x={-350 + chars.length * 80}
      y={-100}
      width={80}
      height={60}
      fill={'#1f6feb'}
      stroke={'#58a6ff'}
      lineWidth={3}
      radius={8}
      opacity={0}
      scale={0}
    >
      <Txt
        ref={bosTxt}
        fontSize={22}
        fill={'#ffffff'}
        fontWeight={700}
      >
        BOS
      </Txt>
    </Rect>,
  );

  yield* all(
    bosBox().opacity(1, 0.4),
    bosBox().scale(1, 0.4),
  );
  yield* waitFor(0.5);

  // Step 3: Tokenize example text
  yield* beginSlide('gpt-a2-tokenization:tokenize');
  yield* subtitle().text("Tokenize: 'hello'", 0.3);

  const exampleText = createRef<Txt>();
  view.add(
    <Txt
      ref={exampleText}
      y={50}
      fontSize={36}
      fill={'#79c0ff'}
      fontWeight={600}
      opacity={0}
    >
      "hello"
    </Txt>,
  );

  yield* exampleText().opacity(1, 0.5);
  yield* waitFor(0.5);

  // Step 4: Show token IDs
  yield* beginSlide('gpt-a2-tokenization:show-ids');
  yield* subtitle().text('Convert to token IDs: [BOS, h, e, l, l, o]', 0.3);

  const tokenIDs = ['BOS', '7', '4', '11', '11', '14'];
  const tokenRefs: any[] = [];

  for (let i = 0; i < tokenIDs.length; i++) {
    const tokenBox = createRef<Rect>();
    const tokenTxt = createRef<Txt>();
    const isSpecial = tokenIDs[i] === 'BOS';

    view.add(
      <Rect
        ref={tokenBox}
        x={-250 + i * 100}
        y={200}
        width={80}
        height={60}
        fill={isSpecial ? '#1f6feb' : '#21262d'}
        stroke={isSpecial ? '#58a6ff' : '#30363d'}
        lineWidth={isSpecial ? 3 : 2}
        radius={8}
        opacity={0}
        scale={0}
      >
        <Txt
          ref={tokenTxt}
          fontSize={24}
          fill={'#c9d1d9'}
          fontWeight={isSpecial ? 700 : 600}
        >
          {tokenIDs[i]}
        </Txt>
      </Rect>,
    );

    tokenRefs.push({box: tokenBox, txt: tokenTxt});

    yield* all(
      tokenBox().opacity(1, 0.2),
      tokenBox().scale(1, 0.2),
    );
    yield* waitFor(0.1);
  }

  yield* waitFor(1);
});
