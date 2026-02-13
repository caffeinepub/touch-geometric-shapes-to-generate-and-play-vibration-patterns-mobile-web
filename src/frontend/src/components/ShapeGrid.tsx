import ShapeTile from './ShapeTile';

interface Shape {
  id: string;
  label: string;
  imageSrc: string;
}

interface ShapeGridProps {
  shapes: Shape[];
  onShapeTap: (shapeId: string) => void;
  activeShapeId: string | null;
}

export default function ShapeGrid({ shapes, onShapeTap, activeShapeId }: ShapeGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
      {shapes.map((shape) => (
        <ShapeTile
          key={shape.id}
          shape={shape}
          isActive={activeShapeId === shape.id}
          onTap={() => onShapeTap(shape.id)}
        />
      ))}
    </div>
  );
}
