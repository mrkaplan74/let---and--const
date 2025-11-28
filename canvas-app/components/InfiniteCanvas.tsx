'use client';

import { useRef, useState, useEffect } from 'react';
import { Stage, Layer, Line, Rect, Circle, Arrow, Text as KonvaText, Image as KonvaImage } from 'react-konva';
import { v4 as uuidv4 } from 'uuid';
import type { KonvaEventObject } from 'konva/lib/Node';
import type Konva from 'konva';
import {
  Tool,
  CanvasElement,
  PenElement,
  RectangleElement,
  CircleElement,
  LineElement,
  ArrowElement,
  TextElement,
  ImageElement,
  Point,
} from '@/types/canvas';

interface InfiniteCanvasProps {
  elements: CanvasElement[];
  onElementsChange: (elements: CanvasElement[]) => void;
  selectedTool: Tool;
  color: string;
  strokeWidth: number;
  fill?: string;
  fontSize: number;
  onAddImage: (image: ImageElement) => void;
}

export default function InfiniteCanvas({
  elements,
  onElementsChange,
  selectedTool,
  color,
  strokeWidth,
  fill,
  fontSize,
  onAddImage,
}: InfiniteCanvasProps) {
  const stageRef = useRef<Konva.Stage>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentElement, setCurrentElement] = useState<CanvasElement | null>(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState<Point>({ x: 0, y: 0 });
  const [stageSize, setStageSize] = useState({ width: 1000, height: 800 });
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      setStageSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const handleMouseDown = (e: KonvaEventObject<MouseEvent>) => {
    if (selectedTool === 'select') {
      setIsDragging(true);
      return;
    }

    const stage = e.target.getStage();
    if (!stage) return;

    const pointerPosition = stage.getPointerPosition();
    if (!pointerPosition) return;

    const x = (pointerPosition.x - position.x) / scale;
    const y = (pointerPosition.y - position.y) / scale;

    setIsDrawing(true);

    const baseElement = {
      id: uuidv4(),
      color,
      strokeWidth,
      x,
      y,
    };

    let newElement: CanvasElement | null = null;

    switch (selectedTool) {
      case 'pen':
        newElement = {
          ...baseElement,
          type: 'pen',
          points: [0, 0],
        } as PenElement;
        break;
      case 'rectangle':
        newElement = {
          ...baseElement,
          type: 'rectangle',
          width: 0,
          height: 0,
          fill,
        } as RectangleElement;
        break;
      case 'circle':
        newElement = {
          ...baseElement,
          type: 'circle',
          radius: 0,
          fill,
        } as CircleElement;
        break;
      case 'line':
        newElement = {
          ...baseElement,
          type: 'line',
          points: [0, 0, 0, 0],
        } as LineElement;
        break;
      case 'arrow':
        newElement = {
          ...baseElement,
          type: 'arrow',
          points: [0, 0, 0, 0],
          pointerLength: 10,
          pointerWidth: 10,
        } as ArrowElement;
        break;
      case 'text':
        const text = prompt('Enter text:');
        if (text) {
          newElement = {
            ...baseElement,
            type: 'text',
            text,
            fontSize,
            fontFamily: 'Arial',
          } as TextElement;
          onElementsChange([...elements, newElement]);
        }
        setIsDrawing(false);
        return;
    }

    if (newElement) {
      setCurrentElement(newElement);
    }
  };

  const handleMouseMove = (e: KonvaEventObject<MouseEvent>) => {
    if (selectedTool === 'select' && isDragging) {
      const stage = e.target.getStage();
      if (!stage) return;

      const newPos = {
        x: position.x + e.evt.movementX,
        y: position.y + e.evt.movementY,
      };
      setPosition(newPos);
      return;
    }

    if (!isDrawing || !currentElement) return;

    const stage = e.target.getStage();
    if (!stage) return;

    const pointerPosition = stage.getPointerPosition();
    if (!pointerPosition) return;

    const x = (pointerPosition.x - position.x) / scale;
    const y = (pointerPosition.y - position.y) / scale;

    const dx = x - currentElement.x;
    const dy = y - currentElement.y;

    let updatedElement: CanvasElement = { ...currentElement };

    switch (currentElement.type) {
      case 'pen':
        const penElement = currentElement as PenElement;
        updatedElement = {
          ...penElement,
          points: [...penElement.points, dx, dy],
        };
        break;
      case 'rectangle':
        updatedElement = {
          ...currentElement,
          width: dx,
          height: dy,
        } as RectangleElement;
        break;
      case 'circle':
        const radius = Math.sqrt(dx * dx + dy * dy);
        updatedElement = {
          ...currentElement,
          radius,
        } as CircleElement;
        break;
      case 'line':
      case 'arrow':
        updatedElement = {
          ...currentElement,
          points: [0, 0, dx, dy],
        } as LineElement | ArrowElement;
        break;
    }

    setCurrentElement(updatedElement);
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      return;
    }

    if (!isDrawing || !currentElement) return;

    setIsDrawing(false);
    onElementsChange([...elements, currentElement]);
    setCurrentElement(null);
  };

  const handleWheel = (e: KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault();

    const stage = e.target.getStage();
    if (!stage) return;

    const oldScale = scale;
    const pointer = stage.getPointerPosition();
    if (!pointer) return;

    const mousePointTo = {
      x: (pointer.x - position.x) / oldScale,
      y: (pointer.y - position.y) / oldScale,
    };

    const scaleBy = 1.1;
    const newScale = e.evt.deltaY < 0 ? oldScale * scaleBy : oldScale / scaleBy;

    const clampedScale = Math.max(0.1, Math.min(10, newScale));

    setScale(clampedScale);
    setPosition({
      x: pointer.x - mousePointTo.x * clampedScale,
      y: pointer.y - mousePointTo.y * clampedScale,
    });
  };

  const renderElement = (element: CanvasElement) => {
    const commonProps = {
      key: element.id,
      stroke: element.color,
      strokeWidth: element.strokeWidth,
    };

    switch (element.type) {
      case 'pen':
        const penElement = element as PenElement;
        return (
          <Line
            {...commonProps}
            x={penElement.x}
            y={penElement.y}
            points={penElement.points}
            tension={0.5}
            lineCap="round"
            lineJoin="round"
          />
        );
      case 'rectangle':
        const rectElement = element as RectangleElement;
        return (
          <Rect
            {...commonProps}
            x={rectElement.x}
            y={rectElement.y}
            width={rectElement.width}
            height={rectElement.height}
            fill={rectElement.fill}
          />
        );
      case 'circle':
        const circleElement = element as CircleElement;
        return (
          <Circle
            {...commonProps}
            x={circleElement.x}
            y={circleElement.y}
            radius={circleElement.radius}
            fill={circleElement.fill}
          />
        );
      case 'line':
        const lineElement = element as LineElement;
        return (
          <Line
            {...commonProps}
            x={lineElement.x}
            y={lineElement.y}
            points={lineElement.points}
          />
        );
      case 'arrow':
        const arrowElement = element as ArrowElement;
        return (
          <Arrow
            {...commonProps}
            x={arrowElement.x}
            y={arrowElement.y}
            points={arrowElement.points}
            pointerLength={arrowElement.pointerLength}
            pointerWidth={arrowElement.pointerWidth}
          />
        );
      case 'text':
        const textElement = element as TextElement;
        return (
          <KonvaText
            key={textElement.id}
            x={textElement.x}
            y={textElement.y}
            text={textElement.text}
            fontSize={textElement.fontSize}
            fontFamily={textElement.fontFamily}
            fill={textElement.color}
          />
        );
      case 'image':
        const imageElement = element as ImageElement;
        const imageObj = new window.Image();
        imageObj.src = imageElement.src;
        return (
          <KonvaImage
            key={imageElement.id}
            x={imageElement.x}
            y={imageElement.y}
            image={imageObj}
            width={imageElement.width}
            height={imageElement.height}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-screen overflow-hidden bg-gray-100">
      <Stage
        ref={stageRef}
        width={stageSize.width}
        height={stageSize.height}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        scaleX={scale}
        scaleY={scale}
        x={position.x}
        y={position.y}
        className="cursor-crosshair"
      >
        <Layer>
          {elements.map(renderElement)}
          {currentElement && renderElement(currentElement)}
        </Layer>
      </Stage>
    </div>
  );
}
