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
  yield* beginSlide('micrograd:init');
  yield* all(
    aNode().opacity(1, 0.4),
    aNode().scale(1, 0.4),
  );
  yield* waitFor(0.1);

  // ════════════════════════════════════════════
  // STEP 1: create-b — node b appears
  // ════════════════════════════════════════════
  yield* beginSlide('micrograd:create-b');
  yield* all(
    bNode().opacity(1, 0.4),
    bNode().scale(1, 0.4),
  );
  yield* waitFor(0.1);

  // ════════════════════════════════════════════
  // STEP 2: multiply-ab — * op + edges + node c
  // ════════════════════════════════════════════
  yield* beginSlide('micrograd:multiply-ab');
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

  // ════════════════════════════════════════════
  // STEP 3: add-c-10 — + op + node 10 + edges + node d
  // ════════════════════════════════════════════
  yield* beginSlide('micrograd:add-c-10');
  yield* all(
    tenNode().opacity(1, 0.4),
    tenNode().scale(1, 0.4),
    add1().opacity(1, 0.3),
    add1().scale(1, 0.3),
    edgeC_add1().opacity(1, 0.3),
    edgeTen_add1().opacity(1, 0.3),
  );
  yield* all(
    edgeAdd1_d().opacity(1, 0.3),
    dNode().opacity(1, 0.4),
    dNode().scale(1, 0.4),
  );
  yield* waitFor(0.1);

  // ════════════════════════════════════════════
  // STEP 4: create-f — node f appears
  // ════════════════════════════════════════════
  yield* beginSlide('micrograd:create-f');
  yield* all(
    fNode().opacity(1, 0.4),
    fNode().scale(1, 0.4),
  );
  yield* waitFor(0.1);

  // ════════════════════════════════════════════
  // STEP 5: multiply-df — * op + edges + node L
  // ════════════════════════════════════════════
  yield* beginSlide('micrograd:multiply-df');
  yield* all(
    mul2().opacity(1, 0.3),
    mul2().scale(1, 0.3),
    edgeD_mul2().opacity(1, 0.3),
    edgeF_mul2().opacity(1, 0.3),
  );
  yield* all(
    edgeMul2_L().opacity(1, 0.3),
    LNode().opacity(1, 0.4),
    LNode().scale(1, 0.4),
  );
  yield* waitFor(0.1);

  // ════════════════════════════════════════════
  // STEP 6: backprop-L — L.grad = 1.0
  // ════════════════════════════════════════════
  yield* beginSlide('micrograd:backprop-L');
  LNode().gradValue(VALUE_NODES.L.grad);
  yield* LNode().gradOpacity(1, 0.5);
  yield* waitFor(0.1);

  // ════════════════════════════════════════════
  // STEP 7: backprop-df — d.grad = -2.0, f.grad = 4.0
  // ════════════════════════════════════════════
  yield* beginSlide('micrograd:backprop-df');
  yield* all(
    backpropEdgeFlash(edgeMul2_L()),
    backpropEdgeFlash(edgeD_mul2()),
    backpropEdgeFlash(edgeF_mul2()),
  );
  dNode().gradValue(VALUE_NODES.d.grad);
  fNode().gradValue(VALUE_NODES.f.grad);
  yield* all(
    dNode().gradOpacity(1, 0.5),
    fNode().gradOpacity(1, 0.5),
  );
  yield* waitFor(0.1);

  // ════════════════════════════════════════════
  // STEP 8: backprop-c10 — c.grad = -2.0
  // ════════════════════════════════════════════
  yield* beginSlide('micrograd:backprop-c10');
  yield* all(
    backpropEdgeFlash(edgeAdd1_d()),
    backpropEdgeFlash(edgeC_add1()),
    backpropEdgeFlash(edgeTen_add1()),
  );
  cNode().gradValue(VALUE_NODES.c.grad);
  tenNode().gradValue(VALUE_NODES.ten.grad);
  yield* all(
    cNode().gradOpacity(1, 0.5),
    tenNode().gradOpacity(1, 0.5),
  );
  yield* waitFor(0.1);

  // ════════════════════════════════════════════
  // STEP 9: backprop-ab — a.grad = 6.0, b.grad = -4.0
  // ════════════════════════════════════════════
  yield* beginSlide('micrograd:backprop-ab');
  yield* all(
    backpropEdgeFlash(edgeMul1_c()),
    backpropEdgeFlash(edgeA_mul1()),
    backpropEdgeFlash(edgeB_mul1()),
  );
  aNode().gradValue(VALUE_NODES.a.grad);
  bNode().gradValue(VALUE_NODES.b.grad);
  yield* all(
    aNode().gradOpacity(1, 0.5),
    bNode().gradOpacity(1, 0.5),
  );
  yield* waitFor(0.1);

  // ════════════════════════════════════════════
  // STEP 10: complete — settle animation
  // ════════════════════════════════════════════
  yield* beginSlide('micrograd:complete');
  // Subtle pulse on all nodes to show completion
  const allValueNodes = [aNode, bNode, cNode, tenNode, dNode, fNode, LNode];
  yield* all(
    ...allValueNodes.map(n => n().scale(1.05, 0.3).to(1, 0.3)),
  );
  yield* waitFor(0.3);
});
