# Floor Plan Canvas App

A simple floor plan designer built with Next.js and Fabric.js.

## Features

- ✋ **Select Mode**: Click and drag to move/resize objects
- 📏 **Draw Walls**: Click and drag to draw wall lines
- 🏠 **Draw Rooms**: Click and drag to create rectangular rooms
- 🗑️ **Delete**: Remove selected objects
- 🧹 **Clear All**: Reset the canvas
- Grid background for alignment

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Select a drawing mode** from the toolbar (Select, Draw Wall, or Draw Room)
2. **Click and drag** on the canvas to draw
3. **Switch to Select mode** to move and resize objects
4. **Click an object** to select it, then use "Delete Selected" to remove it
5. **Use "Clear All"** to start over

## Tech Stack

- Next.js 14
- React 18
- Fabric.js 5.3
- TypeScript
- Tailwind CSS

## What's Next?

To enhance this for production:
- Add snap-to-grid functionality
- Add dimension measurements
- Add text labels for rooms
- Export/import floor plans (JSON)
- Add more shapes (doors, windows, furniture)
- Undo/redo functionality
- Zoom and pan controls
- Save to localStorage or database
