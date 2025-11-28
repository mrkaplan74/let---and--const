export type Tool =
  | 'select'
  | 'pen'
  | 'rectangle'
  | 'circle'
  | 'line'
  | 'arrow'
  | 'text'
  | 'image'
  | 'eraser';

export interface Point {
  x: number;
  y: number;
}

export interface DrawingElement {
  id: string;
  type: 'pen' | 'rectangle' | 'circle' | 'line' | 'arrow' | 'text' | 'image';
  color: string;
  strokeWidth: number;
  x: number;
  y: number;
}

export interface PenElement extends DrawingElement {
  type: 'pen';
  points: number[];
}

export interface RectangleElement extends DrawingElement {
  type: 'rectangle';
  width: number;
  height: number;
  fill?: string;
}

export interface CircleElement extends DrawingElement {
  type: 'circle';
  radius: number;
  fill?: string;
}

export interface LineElement extends DrawingElement {
  type: 'line';
  points: number[];
}

export interface ArrowElement extends DrawingElement {
  type: 'arrow';
  points: number[];
  pointerLength: number;
  pointerWidth: number;
}

export interface TextElement extends DrawingElement {
  type: 'text';
  text: string;
  fontSize: number;
  fontFamily: string;
}

export interface ImageElement extends DrawingElement {
  type: 'image';
  src: string;
  width: number;
  height: number;
}

export type CanvasElement =
  | PenElement
  | RectangleElement
  | CircleElement
  | LineElement
  | ArrowElement
  | TextElement
  | ImageElement;

export interface CanvasState {
  elements: CanvasElement[];
  selectedTool: Tool;
  color: string;
  strokeWidth: number;
  fill?: string;
  fontSize: number;
  scale: number;
  position: Point;
}
