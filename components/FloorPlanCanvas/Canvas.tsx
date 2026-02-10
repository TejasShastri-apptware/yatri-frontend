/**
 * Canvas component wrapper for the Floor Plan Designer
 */

import { forwardRef } from 'react';

interface CanvasProps {
    // Additional props can be added here as needed
}

const Canvas = forwardRef<HTMLCanvasElement, CanvasProps>((props, ref) => {
    return (
        <div className="flex-1 flex items-center justify-center p-8">
            <div className="bg-white shadow-lg rounded-lg p-4">
                <canvas ref={ref} />
            </div>
        </div>
    );
});

Canvas.displayName = 'Canvas';

export default Canvas;
