import type {Step} from '../../types';

export const STEPS: Step[] = [
  {index: 0, slideName: 'micrograd:init', lineIndex: 0, label: 'Create a = Value(2.0)'},
  {index: 1, slideName: 'micrograd:create-b', lineIndex: 1, label: 'Create b = Value(-3.0)'},
  {index: 2, slideName: 'micrograd:multiply-ab', lineIndex: 2, label: 'c = a * b = -6.0'},
  {index: 3, slideName: 'micrograd:add-c-10', lineIndex: 3, label: 'd = c + 10 = 4.0'},
  {index: 4, slideName: 'micrograd:create-f', lineIndex: 4, label: 'Create f = Value(-2.0)'},
  {index: 5, slideName: 'micrograd:multiply-df', lineIndex: 5, label: 'L = d * f = -8.0'},
  {index: 6, slideName: 'micrograd:backprop-L', lineIndex: 6, label: 'L.grad = 1.0'},
  {index: 7, slideName: 'micrograd:backprop-df', lineIndex: 6, label: 'd.grad = -2.0, f.grad = 4.0'},
  {index: 8, slideName: 'micrograd:backprop-c10', lineIndex: 6, label: 'c.grad = -2.0'},
  {index: 9, slideName: 'micrograd:backprop-ab', lineIndex: 6, label: 'a.grad = 6.0, b.grad = -4.0'},
  {index: 10, slideName: 'micrograd:complete', lineIndex: 6, label: 'All gradients computed'},
];

export const TOTAL_STEPS = STEPS.length;

export const CODE_LINES = [
  'a = Value(2.0)',
  'b = Value(-3.0)',
  'c = a * b',
  'd = c + Value(10.0)',
  'f = Value(-2.0)',
  'L = d * f',
  'L.backward()',
];
