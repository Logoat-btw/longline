import { useDrag } from "react-dnd";

export const Draggable= ({ id, title }) => {
    const [{ isDragging }, drag, dragPreview] = useDrag(() => ({
        type: "card",
        item: { id, title },
        collect: (monitor) => ({
            isDragging: monitor.isDragging(),
        }),
    }), [id, title]);

    return (
        <div
            ref={drag}
            style={{
                opacity: isDragging ? 0.5 : 1,
                cursor: "move",
            }}
        >
            {title}
        </div>
    );
};
