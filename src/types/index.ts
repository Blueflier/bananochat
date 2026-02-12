export interface Step {
  index: number;
  slideName: string;
  lineIndex: number;
  label: string;
}

export interface NodeState {
  id: string;
  label: string;
  data: number;
  grad: number;
  x: number;
  y: number;
}

export interface OpState {
  id: string;
  op: string;
  x: number;
  y: number;
}

export interface EdgeState {
  from: string;
  to: string;
}

export interface AnimationScene {
  id: string;
  name: string;
  description: string;
  category: 'micrograd' | 'microgpt';
  steps: Step[];
  codeLines: string[];
  codeFileName: string;
}
