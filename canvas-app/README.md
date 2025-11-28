# Infinite Canvas App

A powerful, infinite canvas application built with Next.js that lets you draw, create shapes, add text, and images in an unlimited creative space.

## Features

### 🎨 Drawing Tools
- **Freehand Pen**: Draw smooth freehand lines with adjustable stroke width
- **Shapes**: Create rectangles, circles, lines, and arrows
- **Text**: Add text with customizable font size
- **Images**: Upload and place images anywhere on the canvas

### 🔧 Canvas Controls
- **Infinite Pan**: Click and drag with the Select tool to move around the canvas
- **Zoom**: Use mouse wheel to zoom in and out (0.1x to 10x)
- **Color Picker**: Choose any color for strokes
- **Fill Color**: Add fill colors to shapes
- **Stroke Width**: Adjust line thickness (1-20px)
- **Font Size**: Customize text size (8-120px)

### 💾 Persistence
- **Auto-Save**: All your work is automatically saved to browser local storage
- **Undo/Redo**: Full undo/redo support with keyboard shortcuts
  - Undo: `Ctrl/Cmd + Z`
  - Redo: `Ctrl/Cmd + Y` or `Ctrl/Cmd + Shift + Z`

### 🎯 Additional Features
- **Clear Canvas**: Remove all elements with confirmation
- **Responsive**: Works on all screen sizes
- **Fast Performance**: Built with Konva.js for smooth rendering

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## How to Use

1. **Select a Tool**: Click on any tool icon in the toolbar
2. **Draw**: Click and drag on the canvas to create elements
3. **Pan the Canvas**: Select the "Select/Pan" tool (👆) and drag to move around
4. **Zoom**: Scroll your mouse wheel to zoom in/out
5. **Change Colors**: Use the color pickers for stroke and fill colors
6. **Adjust Settings**: Use the sliders and inputs to customize stroke width and font size
7. **Add Images**: Click the image tool (🖼️) and select an image file
8. **Add Text**: Click the text tool (T) and enter your text when prompted
9. **Undo/Redo**: Use the toolbar buttons or keyboard shortcuts
10. **Clear**: Click "Clear Canvas" to start fresh

## Tech Stack

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Konva.js & React-Konva**: High-performance canvas rendering
- **Tailwind CSS**: Utility-first styling
- **Local Storage**: Client-side data persistence

## Project Structure

```
canvas-app/
├── app/
│   ├── layout.tsx        # Root layout and metadata
│   ├── page.tsx          # Main canvas page with state management
│   └── globals.css       # Global styles
├── components/
│   ├── InfiniteCanvas.tsx # Main canvas component with drawing logic
│   └── Toolbar.tsx        # Toolbar with all tools and controls
├── hooks/
│   └── useLocalStorage.ts # Custom hook for localStorage
├── types/
│   └── canvas.ts          # TypeScript type definitions
└── package.json
```

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Any modern browser with ES6+ support

## Local Storage

The app uses browser localStorage with the key `canvas-elements` to persist your drawings. Your data stays in your browser and is never sent to any server.

## Future Enhancements

Potential features for future development:
- Export canvas to PNG/SVG
- Import/Export canvas data as JSON
- Layers support
- Selection and transformation tools
- Copy/paste elements
- Custom shapes
- Collaboration features
- Cloud sync

## License

MIT License - feel free to use this project for any purpose.

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
