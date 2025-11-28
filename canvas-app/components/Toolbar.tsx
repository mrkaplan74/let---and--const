'use client';

import { Tool } from '@/types/canvas';

interface ToolbarProps {
  selectedTool: Tool;
  onToolChange: (tool: Tool) => void;
  color: string;
  onColorChange: (color: string) => void;
  strokeWidth: number;
  onStrokeWidthChange: (width: number) => void;
  fill?: string;
  onFillChange: (fill: string) => void;
  fontSize: number;
  onFontSizeChange: (size: number) => void;
  onUndo: () => void;
  onRedo: () => void;
  onClear: () => void;
  onImageUpload: (file: File) => void;
  canUndo: boolean;
  canRedo: boolean;
}

export default function Toolbar({
  selectedTool,
  onToolChange,
  color,
  onColorChange,
  strokeWidth,
  onStrokeWidthChange,
  fill,
  onFillChange,
  fontSize,
  onFontSizeChange,
  onUndo,
  onRedo,
  onClear,
  onImageUpload,
  canUndo,
  canRedo,
}: ToolbarProps) {
  const tools: { id: Tool; icon: string; label: string }[] = [
    { id: 'select', icon: '👆', label: 'Select/Pan' },
    { id: 'pen', icon: '✏️', label: 'Pen' },
    { id: 'rectangle', icon: '▭', label: 'Rectangle' },
    { id: 'circle', icon: '○', label: 'Circle' },
    { id: 'line', icon: '─', label: 'Line' },
    { id: 'arrow', icon: '→', label: 'Arrow' },
    { id: 'text', icon: 'T', label: 'Text' },
    { id: 'image', icon: '🖼️', label: 'Image' },
    { id: 'eraser', icon: '🧹', label: 'Eraser' },
  ];

  const handleImageClick = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        onImageUpload(file);
      }
    };
    input.click();
  };

  const handleToolClick = (tool: Tool) => {
    if (tool === 'image') {
      handleImageClick();
    } else {
      onToolChange(tool);
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 bg-white shadow-md border-b border-gray-200 z-50">
      <div className="flex items-center gap-2 p-3">
        {/* Tool Buttons */}
        <div className="flex gap-1 border-r border-gray-300 pr-3">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => handleToolClick(tool.id)}
              className={`px-3 py-2 rounded hover:bg-gray-100 transition-colors ${
                selectedTool === tool.id ? 'bg-blue-500 text-white hover:bg-blue-600' : 'bg-gray-50'
              }`}
              title={tool.label}
            >
              <span className="text-lg">{tool.icon}</span>
            </button>
          ))}
        </div>

        {/* Color Picker */}
        <div className="flex items-center gap-2 border-r border-gray-300 pr-3">
          <label className="text-sm font-medium text-gray-700">Color:</label>
          <input
            type="color"
            value={color}
            onChange={(e) => onColorChange(e.target.value)}
            className="w-10 h-10 rounded cursor-pointer border border-gray-300"
          />
        </div>

        {/* Fill Color */}
        <div className="flex items-center gap-2 border-r border-gray-300 pr-3">
          <label className="text-sm font-medium text-gray-700">Fill:</label>
          <input
            type="color"
            value={fill || '#ffffff'}
            onChange={(e) => onFillChange(e.target.value)}
            className="w-10 h-10 rounded cursor-pointer border border-gray-300"
          />
          <button
            onClick={() => onFillChange('')}
            className="px-2 py-1 text-xs bg-gray-200 rounded hover:bg-gray-300"
            title="No fill"
          >
            None
          </button>
        </div>

        {/* Stroke Width */}
        <div className="flex items-center gap-2 border-r border-gray-300 pr-3">
          <label className="text-sm font-medium text-gray-700">Width:</label>
          <input
            type="range"
            min="1"
            max="20"
            value={strokeWidth}
            onChange={(e) => onStrokeWidthChange(Number(e.target.value))}
            className="w-24"
          />
          <span className="text-sm text-gray-600 w-6">{strokeWidth}</span>
        </div>

        {/* Font Size */}
        <div className="flex items-center gap-2 border-r border-gray-300 pr-3">
          <label className="text-sm font-medium text-gray-700">Font:</label>
          <input
            type="number"
            min="8"
            max="120"
            value={fontSize}
            onChange={(e) => onFontSizeChange(Number(e.target.value))}
            className="w-16 px-2 py-1 border border-gray-300 rounded"
          />
        </div>

        {/* Undo/Redo */}
        <div className="flex gap-1 border-r border-gray-300 pr-3">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className={`px-3 py-2 rounded ${
              canUndo
                ? 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                : 'bg-gray-50 text-gray-400 cursor-not-allowed'
            }`}
            title="Undo (Ctrl+Z)"
          >
            ↶
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className={`px-3 py-2 rounded ${
              canRedo
                ? 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                : 'bg-gray-50 text-gray-400 cursor-not-allowed'
            }`}
            title="Redo (Ctrl+Y)"
          >
            ↷
          </button>
        </div>

        {/* Clear Canvas */}
        <button
          onClick={onClear}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          Clear Canvas
        </button>

        {/* Info */}
        <div className="ml-auto text-sm text-gray-600">
          <p>Use mouse wheel to zoom • Drag with Select tool to pan</p>
        </div>
      </div>
    </div>
  );
}
