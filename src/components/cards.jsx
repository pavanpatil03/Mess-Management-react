import { CardsData } from "../store/cards-store";
import { useContext } from "react";

function Cards({ onCardClick }) {
  const CardsDataContext = useContext(CardsData);

  function CardDetector(item, index) {
    console.log(`${item.name}clicked at ${index}`);
    onCardClick(index);
  }

  return (
    <div className="flex gap-3 sm:gap-4 flex-wrap justify-center items-center w-full px-3 sm:px-4">
      {CardsDataContext.map((item, index) => (
        <div
          onClick={() => {
            CardDetector(item, index);
          }}
          key={index}
          style={{ backgroundColor: item.bgColor }}
          className="text-2xl text-black bg-blue-500 flex flex-col items-center p-4 capitalize my-2 sm:my-4 rounded-xl gap-3 border-none active:scale-95 hover:opacity-90 w-[45%] sm:w-40"
        >
          <p className="text-sm font-normal text-white bold underline">
            {item.name}
          </p>
          <p className="text-3xl font-bold text-white">{item.numbers}</p>
        </div>
      ))}
    </div>
  );
}
export default Cards;
