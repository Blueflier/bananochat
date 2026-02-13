/** @jsxImportSource @motion-canvas/2d */
import {Line, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  beginSlide,
  createRef,
  waitFor,
} from '@motion-canvas/core';
import {ValueNode} from '../components/ValueNode';
import {OpNode} from '../components/OpNode';
import {VALUE_NODES, OP_NODES} from '../lib/graph';

export default makeScene2D(function* (view) {
  // ── Refs for value nodes ──
  const aNode = createRef<ValueNode>();
  const bNode = createRef<ValueNode>();
  const cNode = createRef<ValueNode>();
  const tenNode = createRef<ValueNode>();
  const dNode = createRef<ValueNode>();
  const fNode = createRef<ValueNode>();
  const LNode = createRef<ValueNode>();

  // ── Refs for op nodes ──
  const mul1 = createRef<OpNode>();
  const add1 = createRef<OpNode>();
  const mul2 = createRef<OpNode>();

  // ── Refs for edges ──
  const edgeA_mul1 = createRef<Line>();
  const edgeB_mul1 = createRef<Line>();
  const edgeMul1_c = createRef<Line>();
  const edgeC_add1 = createRef<Line>();
  const edgeTen_add1 = createRef<Line>();
  const edgeAdd1_d = createRef<Line>();
  const edgeD_mul2 = createRef<Line>();
  const edgeF_mul2 = createRef<Line>();
  const edgeMul2_L = createRef<Line>();

  // ── Helper: edge styling ──
  const edgeStyle = {
    stroke: '#30363d',
    lineWidth: 2,
    endArrow: true,
    arrowSize: 10,
    opacity: 0,
  } as const;

  const backpropEdgeFlash = function* (edge: Line, duration = 0.4) {
    yield* all(
      edge.stroke('#f0883e', duration / 2).to('#30363d', duration / 2),
      edge.lineWidth(4, duration / 2).to(2, duration / 2),
    );
  };

  // ── Add all nodes to view (initially invisible) ──
  view.add(
    <>
      {/* Value nodes */}
      <ValueNode
        ref={aNode}
        label={'a'}
        dataValue={VALUE_NODES.a.data}
        x={VALUE_NODES.a.x}
        y={VALUE_NODES.a.y}
        opacity={0}
        scale={0}
      />
      <ValueNode
        ref={bNode}
        label={'b'}
        dataValue={VALUE_NODES.b.data}
        x={VALUE_NODES.b.x}
        y={VALUE_NODES.b.y}
        opacity={0}
        scale={0}
      />
      <ValueNode
        ref={cNode}
        label={'c'}
        dataValue={VALUE_NODES.c.data}
        x={VALUE_NODES.c.x}
        y={VALUE_NODES.c.y}
        opacity={0}
        scale={0}
      />
      <ValueNode
        ref={tenNode}
        label={'10'}
        dataValue={VALUE_NODES.ten.data}
        x={VALUE_NODES.ten.x}
        y={VALUE_NODES.ten.y}
        opacity={0}
        scale={0}
      />
      <ValueNode
        ref={dNode}
        label={'d'}
        dataValue={VALUE_NODES.d.data}
        x={VALUE_NODES.d.x}
        y={VALUE_NODES.d.y}
        opacity={0}
        scale={0}
      />
      <ValueNode
        ref={fNode}
        label={'f'}
        dataValue={VALUE_NODES.f.data}
        x={VALUE_NODES.f.x}
        y={VALUE_NODES.f.y}
        opacity={0}
        scale={0}
      />
      <ValueNode
        ref={LNode}
        label={'L'}
        dataValue={VALUE_NODES.L.data}
        x={VALUE_NODES.L.x}
        y={VALUE_NODES.L.y}
        opacity={0}
        scale={0}
      />

      {/* Op nodes */}
      <OpNode
        ref={mul1}
        op={'*'}
        x={OP_NODES.mul1.x}
        y={OP_NODES.mul1.y}
        opacity={0}
        scale={0}
      />
      <OpNode
        ref={add1}
        op={'+'}
        x={OP_NODES.add1.x}
        y={OP_NODES.add1.y}
        opacity={0}
        scale={0}
      />
      <OpNode
        ref={mul2}
        op={'*'}
        x={OP_NODES.mul2.x}
        y={OP_NODES.mul2.y}
        opacity={0}
        scale={0}
      />

      {/* Edges */}
      <Line
        ref={edgeA_mul1}
        points={[
          [VALUE_NODES.a.x + 70, VALUE_NODES.a.y],
          [OP_NODES.mul1.x - 30, OP_NODES.mul1.y],
        ]}
        {...edgeStyle}
      />
      <Line
        ref={edgeB_mul1}
        points={[
          [VALUE_NODES.b.x + 70, VALUE_NODES.b.y],
          [OP_NODES.mul1.x - 30, OP_NODES.mul1.y],
        ]}
        {...edgeStyle}
      />
      <Line
        ref={edgeMul1_c}
        points={[
          [OP_NODES.mul1.x + 30, OP_NODES.mul1.y],
          [VALUE_NODES.c.x - 70, VALUE_NODES.c.y],
        ]}
        {...edgeStyle}
      />
      <Line
        ref={edgeC_add1}
        points={[
          [VALUE_NODES.c.x + 70, VALUE_NODES.c.y],
          [OP_NODES.add1.x - 30, OP_NODES.add1.y],
        ]}
        {...edgeStyle}
      />
      <Line
        ref={edgeTen_add1}
        points={[
          [VALUE_NODES.ten.x + 70, VALUE_NODES.ten.y],
          [OP_NODES.add1.x - 30, OP_NODES.add1.y],
        ]}
        {...edgeStyle}
      />
      <Line
        ref={edgeAdd1_d}
        points={[
          [OP_NODES.add1.x + 30, OP_NODES.add1.y],
          [VALUE_NODES.d.x - 70, VALUE_NODES.d.y],
        ]}
        {...edgeStyle}
      />
      <Line
        ref={edgeD_mul2}
        points={[
          [VALUE_NODES.d.x + 70, VALUE_NODES.d.y],
          [OP_NODES.mul2.x - 30, OP_NODES.mul2.y],
        ]}
        {...edgeStyle}
      />
      <Line
        ref={edgeF_mul2}
        points={[
          [VALUE_NODES.f.x + 70, VALUE_NODES.f.y],
          [OP_NODES.mul2.x - 30, OP_NODES.mul2.y],
        ]}
        {...edgeStyle}
      />
      <Line
        ref={edgeMul2_L}
        points={[
          [OP_NODES.mul2.x + 30, OP_NODES.mul2.y],
          [VALUE_NODES.L.x - 70, VALUE_NODES.L.y],
        ]}
        {...edgeStyle}
      />
    </>,
  );

  // ════════════════════════════════════════════
  // STEP 0: init — node a appears
  // ════════════════════════════════════════════
  yield* beginSlide('test05:init');
  yield* all(
    aNode().opacity(1, 0.4),
    aNode().scale(1, 0.4),
  );
  yield* waitFor(0.1);

  // ════════════════════════════════════════════
  // STEP 1: create-b — node b appears
  // ════════════════════════════════════════════
  yield* beginSlide('test05:create-b');
  yield* all(
    bNode().opacity(1, 0.4),
    bNode().scale(1, 0.4),
  );
  yield* waitFor(0.1);

  // ════════════════════════════════════════════
  // STEP 2: multiply-ab — * op + edges + node c
  // ════════════════════════════════════════════
  yield* beginSlide('test05:multiply-ab');
  yield* all(
    mul1().opacity(1, 0.3),
    mul1().scale(1, 0.3),
    edgeA_mul1().opacity(1, 0.3),
    edgeB_mul1().opacity(1, 0.3),
  );
  yield* all(
    edgeMul1_c().opacity(1, 0.3),
    cNode().opacity(1, 0.4),
    cNode().scale(1, 0.4),
  );
  yield* waitFor(0.1);

  // Continue with remaining steps...
  yield* beginSlide('test05:complete');
  yield* waitFor(0.3);
});
