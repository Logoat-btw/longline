import CardWrapper from "./CardWrapper";

const CardComponent = ({ card }) => {
  return (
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
  );
};

export default CardComponent;
