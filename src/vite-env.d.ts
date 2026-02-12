/// <reference types="vite/client" />

declare module '*?scene' {
  const scene: import('@motion-canvas/core').FullSceneDescription;
  export default scene;
}

declare namespace JSX {
  interface IntrinsicElements {
    'motion-canvas-player': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        src?: string;
        auto?: string | boolean;
        quality?: string | number;
        width?: string | number;
        height?: string | number;
        variables?: string;
      },
      HTMLElement
    >;
  }
}
