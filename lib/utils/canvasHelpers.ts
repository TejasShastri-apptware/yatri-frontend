/**
 * Canvas utility functions for the Floor Plan application
 */

import { fabric } from 'fabric';
import type { CanvasConfig } from '../types/canvas.types';

/**
 * Default canvas configuration
 */
export const DEFAULT_CANVAS_CONFIG: CanvasConfig = {
    width: 1200,
    height: 700,
    backgroundColor: '#f5f5f5',
    gridSize: 20,
    gridColor: '#ddd',
};

/**
 * Default wall drawing options
 */
export const DEFAULT_WALL_OPTIONS = {
    stroke: '#333',
    strokeWidth: 8,
};

/**
 * Default room drawing options
 */
export const DEFAULT_ROOM_OPTIONS = {
    fill: 'rgba(100, 150, 255, 0.3)',
    stroke: '#2563eb',
    strokeWidth: 2,
};

/**
 * Default camera drawing options
 */
export const DEFAULT_CAMERA_OPTIONS = {
    fill: '#ef4444',
    stroke: '#991b1b',
    strokeWidth: 2,
    radius: 15,
};

/**
 * Default door drawing options
 */
export const DEFAULT_DOOR_OPTIONS = {
    stroke: '#8b5cf6',
    strokeWidth: 3,
    fill: 'rgba(139, 92, 246, 0.1)',
};

/**
 * Add a grid to the canvas
 * @param canvas - The Fabric.js canvas instance
 * @param gridSize - Size of each grid cell (default: 20)
 * @param gridColor - Color of grid lines (default: '#ddd')
 */
export const addGrid = (
    canvas: fabric.Canvas,
    gridSize: number = DEFAULT_CANVAS_CONFIG.gridSize,
    gridColor: string = DEFAULT_CANVAS_CONFIG.gridColor
): void => {
    const width = canvas.width || DEFAULT_CANVAS_CONFIG.width;
    const height = canvas.height || DEFAULT_CANVAS_CONFIG.height;

    // Add vertical grid lines
    for (let i = 0; i < width / gridSize; i++) {
        canvas.add(
            new fabric.Line([i * gridSize, 0, i * gridSize, height], {
                stroke: gridColor,
                strokeWidth: 1,
                selectable: false,
                evented: false,
            })
        );
    }

    // Add horizontal grid lines
    for (let i = 0; i < height / gridSize; i++) {
        canvas.add(
            new fabric.Line([0, i * gridSize, width, i * gridSize], {
                stroke: gridColor,
                strokeWidth: 1,
                selectable: false,
                evented: false,
            })
        );
    }
};

/**
 * Clear all objects from the canvas except grid lines
 * @param canvas - The Fabric.js canvas instance
 */
export const clearCanvas = (canvas: fabric.Canvas): void => {
    const objects = canvas.getObjects();

    // Remove all objects except grid lines
    objects.forEach((obj) => {
        if (obj.type !== 'line' || (obj as fabric.Line).stroke !== DEFAULT_CANVAS_CONFIG.gridColor) {
            canvas.remove(obj);
        }
    });

    canvas.renderAll();
};

/**
 * Delete the currently selected object from the canvas
 * @param canvas - The Fabric.js canvas instance
 */
export const deleteSelected = (canvas: fabric.Canvas): void => {
    const activeObject = canvas.getActiveObject();
    if (activeObject) {
        canvas.remove(activeObject);
        canvas.renderAll();
    }
};

/**
 * Check if an object is a grid line
 * @param obj - The Fabric.js object to check
 * @returns True if the object is a grid line
 */
export const isGridLine = (obj: fabric.Object): boolean => {
    return obj.type === 'line' && (obj as fabric.Line).stroke === DEFAULT_CANVAS_CONFIG.gridColor;
};
