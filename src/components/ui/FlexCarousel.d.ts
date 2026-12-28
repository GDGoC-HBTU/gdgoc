import type { CSSProperties } from "react";

export type FlexCarouselItem = {
  readonly src: string;
  readonly alt?: string;
  readonly title?: string;
  readonly subtitle?: string;
};

export type FlexCarouselProps = {
  readonly items?: readonly FlexCarouselItem[];
  readonly preset?: "liquid" | "ribbon" | "vortex" | "arch";
  readonly intro?: "rise" | "bloom" | "spin" | "deal" | "none";
  readonly fit?: "natural" | "portrait" | "square" | "landscape";
  readonly cardHeight?: number;
  readonly gap?: number;
  readonly radius?: number;
  readonly lensWidth?: number;
  readonly lensHeight?: number;
  readonly tilt?: number;
  readonly roundness?: number;
  readonly bend?: number;
  readonly reach?: number;
  readonly curl?: "twist" | "rise" | "fall";
  readonly dispersion?: number;
  readonly liquid?: number;
  readonly followCursor?: boolean;
  readonly squeeze?: number;
  readonly focusOnClick?: boolean;
  readonly autoplay?: boolean;
  readonly interval?: number;
  readonly captions?: boolean;
  readonly captureWheel?: boolean;
  readonly onChange?: (index: number, item: FlexCarouselItem) => void;
  readonly onSelect?: (index: number, item: FlexCarouselItem) => void;
  readonly className?: string;
  readonly style?: CSSProperties;
};

declare function FlexCarousel(props: FlexCarouselProps): React.JSX.Element;

export default FlexCarousel;
