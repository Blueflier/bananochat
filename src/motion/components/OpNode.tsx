/** @jsxImportSource @motion-canvas/2d */
import {Circle, Txt, Node, type NodeProps} from '@motion-canvas/2d';
import type {SignalValue, SimpleSignal} from '@motion-canvas/core';

export interface OpNodeProps extends NodeProps {
  op: SignalValue<string>;
}

/**
 * Operation circle displaying *, +, etc.
 */
export class OpNode extends Node {
  public declare readonly op: SimpleSignal<string, this>;

  public constructor(props: OpNodeProps) {
    super({...props});

    this.add(
      <Circle
        width={50}
        height={50}
        fill={'#1f2937'}
        stroke={'#f0883e'}
        lineWidth={2}
      >
        <Txt
          text={() => this.op()}
          fill={'#f0883e'}
          fontSize={22}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
      </Circle>,
    );
  }
}
