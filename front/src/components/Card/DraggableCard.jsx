import { useDrag } from "react-dnd";
import CardWrapper from "./CardWrapper";

const DraggableCard = ({ card }) => {
  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: "card",
      item: card,
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [card]
  );

  return (
    <div
      ref={drag}
      className="cursor-grab hover:scale-105 transition-transform"
      style={{
        opacity: isDragging ? 0.4 : 1,
        zIndex: isDragging ? 50 : 1,
      }}
    >
      <CardWrapper>
        <img
          src={card.image}
          alt={card.name}
          className="w-full h-4/5 object-cover"
        />
        <div className="h-1/5 bg-yellow-500 text-white text-sm font-semibold flex items-center justify-center px-2">
          {card.name}
        </div>
      </CardWrapper>
    </div>
  );
};

export default DraggableCard;
