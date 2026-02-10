'use client';

/**
 * Floor Plan Designer - Main Page Component
 * Refactored to use modular architecture with custom hooks and components
 */

import { useFloorPlanCanvas } from '@/lib/hooks/useFloorPlanCanvas';
import { useDrawingTools } from '@/lib/hooks/useDrawingTools';
import { clearCanvas, deleteSelected } from '@/lib/utils/canvasHelpers';
import { Toolbar, Canvas, Instructions } from '@/components/FloorPlanCanvas';

export default function FloorPlanCanvas() {
  // Initialize canvas
  const { canvasRef, fabricCanvasRef } = useFloorPlanCanvas();

  // Initialize drawing tools
  const { drawMode, setDrawMode } = useDrawingTools({
    canvas: fabricCanvasRef.current,
  });

  // Action handlers
  const handleClearAll = () => {
    if (fabricCanvasRef.current) {
      clearCanvas(fabricCanvasRef.current);
    }
  };

  const handleDeleteSelected = () => {
    if (fabricCanvasRef.current) {
      deleteSelected(fabricCanvasRef.current);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Toolbar
        drawMode={drawMode}
        onModeChange={setDrawMode}
        onDeleteSelected={handleDeleteSelected}
        onClearAll={handleClearAll}
      />

      <Canvas ref={canvasRef} />

      <Instructions />
    </div>
  );
}
