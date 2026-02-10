/**
 * Toolbar component for the Floor Plan Designer
 */

import type { DrawMode } from '@/lib/types/canvas.types';

interface ToolbarProps {
    drawMode: DrawMode;
    onModeChange: (mode: DrawMode) => void;
    onDeleteSelected: () => void;
    onClearAll: () => void;
}

export default function Toolbar({
    drawMode,
    onModeChange,
    onDeleteSelected,
    onClearAll,
}: ToolbarProps) {
    return (
        <div className="bg-white shadow-md p-4 flex gap-3 items-center">
            <h1 className="text-xl font-bold mr-4">Floor Plan Designer</h1>

            <button
                onClick={() => onModeChange('select')}
                className={`px-4 py-2 rounded ${drawMode === 'select'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                    }`}
            >
                ✋ Select
            </button>

            <button
                onClick={() => onModeChange('wall')}
                className={`px-4 py-2 rounded ${drawMode === 'wall'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                    }`}
            >
                📏 Draw Wall
            </button>

            <button
                onClick={() => onModeChange('room')}
                className={`px-4 py-2 rounded ${drawMode === 'room'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                    }`}
            >
                🏠 Draw Room
            </button>

            <button
                onClick={() => onModeChange('camera')}
                className={`px-4 py-2 rounded ${drawMode === 'camera'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                    }`}
            >
                📹 Add Camera
            </button>

            <button
                onClick={() => onModeChange('door')}
                className={`px-4 py-2 rounded ${drawMode === 'door'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                    }`}
            >
                🚪 Draw Door
            </button>

            <div className="flex-1"></div>

            <button
                onClick={onDeleteSelected}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
                🗑️ Delete Selected
            </button>

            <button
                onClick={onClearAll}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
                Clear All
            </button>
        </div>
    );
}
