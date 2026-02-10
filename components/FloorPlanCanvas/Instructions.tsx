/**
 * Instructions component for the Floor Plan Designer
 */

export default function Instructions() {
    return (
        <div className="bg-white border-t p-4 text-sm text-gray-600">
            <strong>Instructions:</strong> Select a mode (Select/Draw Wall/Draw Room), then click
            and drag on the canvas. Use Select mode to move and resize objects. Click Delete
            Selected to remove the selected object.
        </div>
    );
}
