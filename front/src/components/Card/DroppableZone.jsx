import { useDrop } from "react-dnd";
import CardWrapper from "./CardWrapper";
const DroppableZone = ({ addDrop = () => {}, positionIndex }) => {
  const [{ isOver, canDrop }, drop] = useDrop(
    () => ({
      accept: "card",
      canDrop: () => true,
      drop: (card) => addDrop(card, positionIndex),
      collect: (monitor) => ({
        isOver: monitor.isOver(),
        canDrop: monitor.canDrop(),
      }),
    }),
    [positionIndex]
  );

  const showHover = isOver && canDrop;

  return (
    <div ref={drop} className="cursor-pointer">
      <CardWrapper isPlaceholder>
        <div
          className={`w-full h-full flex items-center justify-center text-gray-500 font-medium text-sm
              ${showHover ? "bg-yellow-100" : ""}
            `}
        >
          Placer ici
        </div>
      </CardWrapper>
    </div>
  );
};

export default DroppableZone;
