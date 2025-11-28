'use client';

import { useState, useEffect, useCallback } from 'react';
import InfiniteCanvas from '@/components/InfiniteCanvas';
import Toolbar from '@/components/Toolbar';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { CanvasElement, Tool, ImageElement } from '@/types/canvas';
import { v4 as uuidv4 } from 'uuid';

export default function Home() {
  const [elements, setElements] = useLocalStorage<CanvasElement[]>('canvas-elements', []);
  const [history, setHistory] = useState<CanvasElement[][]>([elements]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedTool, setSelectedTool] = useState<Tool>('pen');
  const [color, setColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [fill, setFill] = useState<string>('');
  const [fontSize, setFontSize] = useState(24);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        handleRedo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [historyIndex]);

  const handleElementsChange = useCallback((newElements: CanvasElement[]) => {
    setElements(newElements);

    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newElements);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [historyIndex, history, setElements]);

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setElements(history[newIndex]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setElements(history[newIndex]);
    }
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear the entire canvas?')) {
      handleElementsChange([]);
    }
  };

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const imageElement: ImageElement = {
          id: uuidv4(),
          type: 'image',
          src: e.target?.result as string,
          x: 100,
          y: 100,
          width: img.width,
          height: img.height,
          color: '#000000',
          strokeWidth: 0,
        };
        handleElementsChange([...elements, imageElement]);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  return (
    <main className="w-full h-screen overflow-hidden">
      <Toolbar
        selectedTool={selectedTool}
        onToolChange={setSelectedTool}
        color={color}
        onColorChange={setColor}
        strokeWidth={strokeWidth}
        onStrokeWidthChange={setStrokeWidth}
        fill={fill}
        onFillChange={setFill}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onClear={handleClear}
        onImageUpload={handleImageUpload}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
      />
      <div className="pt-[72px]">
        <InfiniteCanvas
          elements={elements}
          onElementsChange={handleElementsChange}
          selectedTool={selectedTool}
          color={color}
          strokeWidth={strokeWidth}
          fill={fill}
          fontSize={fontSize}
          onAddImage={(img) => handleElementsChange([...elements, img])}
        />
      </div>
    </main>
  );
}
