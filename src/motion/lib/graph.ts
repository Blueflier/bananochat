/** Graph layout positions for the computational graph nodes */

// Value nodes (label, data value, initial gradient)
export const VALUE_NODES = {
  a: {label: 'a', data: 2.0, grad: 6.0, x: -500, y: -200},
  b: {label: 'b', data: -3.0, grad: -4.0, x: -500, y: 200},
  c: {label: 'c', data: -6.0, grad: -2.0, x: -100, y: 0},
  ten: {label: '10', data: 10.0, grad: -2.0, x: -100, y: 300},
  d: {label: 'd', data: 4.0, grad: -2.0, x: 200, y: 100},
  f: {label: 'f', data: -2.0, grad: 4.0, x: 200, y: 350},
  L: {label: 'L', data: -8.0, grad: 1.0, x: 550, y: 200},
} as const;

// Operation nodes
export const OP_NODES = {
  mul1: {op: '*', x: -300, y: 0},
  add1: {op: '+', x: 50, y: 100},
  mul2: {op: '*', x: 400, y: 200},
} as const;

// Edges: [from, to]
export const EDGES = {
  // Forward pass edges
  a_mul1: {from: 'a', to: 'mul1'},
  b_mul1: {from: 'b', to: 'mul1'},
  mul1_c: {from: 'mul1', to: 'c'},
  c_add1: {from: 'c', to: 'add1'},
  ten_add1: {from: 'ten', to: 'add1'},
  add1_d: {from: 'add1', to: 'd'},
  d_mul2: {from: 'd', to: 'mul2'},
  f_mul2: {from: 'f', to: 'mul2'},
  mul2_L: {from: 'mul2', to: 'L'},
} as const;
