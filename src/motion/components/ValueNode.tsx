/** @jsxImportSource @motion-canvas/2d */
import {Rect, Txt, Node, type NodeProps} from '@motion-canvas/2d';
import {
  createSignal,
  type SignalValue,
  type SimpleSignal,
} from '@motion-canvas/core';

export interface ValueNodeProps extends NodeProps {
  label: SignalValue<string>;
  dataValue: SignalValue<number>;
}

/**
 * A split box showing: top = label + data value, bottom = gradient.
 * Gradient section starts transparent and tweens in during backprop.
 */
export class ValueNode extends Node {
  public declare readonly label: SimpleSignal<string, this>;
  public declare readonly dataValue: SimpleSignal<number, this>;

  public readonly gradValue = createSignal(0);
  public readonly gradOpacity = createSignal(0);

  public constructor(props: ValueNodeProps) {
    super(props);

    // Get the actual values from props (Motion Canvas may have initialized these as signals)
    const labelValue = typeof props.label === 'function' ? props.label() : props.label;
    const dataValueNum = typeof props.dataValue === 'function' ? props.dataValue() : props.dataValue;

    this.add(
      <Rect
        width={140}
        height={90}
        radius={10}
        fill={'#161b22'}
        stroke={'#30363d'}
        lineWidth={2}
        direction={'column'}
        alignItems={'center'}
        justifyContent={'center'}
        layout
      >
        {/* Top: label + data */}
        <Rect
          width={140}
          height={45}
          alignItems={'center'}
          justifyContent={'center'}
          layout
          direction={'row'}
          gap={8}
        >
          <Txt
            text={labelValue}
            fill={'#79c0ff'}
            fontSize={18}
            fontWeight={700}
            fontFamily={'JetBrains Mono, monospace'}
          />
          <Txt
            text={`${dataValueNum}`}
            fill={'#c9d1d9'}
            fontSize={16}
            fontFamily={'JetBrains Mono, monospace'}
          />
        </Rect>
        {/* Bottom: gradient */}
        <Rect
          width={140}
          height={45}
          fill={'#0d1117'}
          radius={[0, 0, 10, 10]}
          alignItems={'center'}
          justifyContent={'center'}
          opacity={() => this.gradOpacity()}
          layout
          gap={4}
        >
          <Txt
            text={'grad'}
            fill={'#8b949e'}
            fontSize={12}
            fontFamily={'JetBrains Mono, monospace'}
          />
          <Txt
            text={() => this.gradValue().toFixed(1)}
            fill={() => (this.gradValue() >= 0 ? '#3fb950' : '#f85149')}
            fontSize={16}
            fontWeight={700}
            fontFamily={'JetBrains Mono, monospace'}
          />
        </Rect>
      </Rect>,
    );
  }
}
