export type ChromaGridItem = {
  readonly image: string;
  readonly title?: string;
  readonly subtitle?: string;
  readonly accent?: string;
  readonly borderColor?: string;
  readonly url?: string;
  readonly alt?: string;
};

export type ChromaGridProps = {
  readonly items?: readonly ChromaGridItem[];
  readonly columns?: number;
  readonly minCardWidth?: number;
  readonly gap?: number;
  readonly radius?: number;
  readonly softness?: number;
  readonly damping?: number;
  readonly fadeOut?: number;
  readonly grayscale?: number;
  readonly dim?: number;
  readonly glow?: number;
  readonly borderGlow?: number;
  readonly reveal?: "spotlight" | "card";
  readonly aspectRatio?: string;
  readonly cardRadius?: number;
  readonly showInfo?: boolean;
  readonly frame?: boolean;
  readonly theme?: "dark" | "light";
  readonly className?: string;
};

export declare function ChromaGrid(props: ChromaGridProps): React.JSX.Element;
export default ChromaGrid;
