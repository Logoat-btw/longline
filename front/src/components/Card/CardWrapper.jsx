const CardWrapper = ({ children, isPlaceholder = false }) => {
  return (
    <div
      className={`min-w-[120px] w-[120px] h-52 rounded-xl overflow-hidden shadow-md flex flex-col
        ${
          isPlaceholder
            ? "border-2 border-dashed border-gray-400 bg-gray-100"
            : "bg-white border border-blue-200"
        }
      `}
    >
      {children}
    </div>
  );
};

export default CardWrapper;
