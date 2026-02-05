function Cards({ data }) {
  function CardDetector(item, index) {
    console.log(`${item.name}clicked at ${index}`);
  }
  return (
    <div className="flex gap-4 flex-wrap justify-center items-center w-full">
      {data.map((item, index) => (
        <div
          onClick={() => {
            CardDetector(item, index);
          }}
          key={index}
          style={{ backgroundColor: item.bgColor }}
          className="text-2xl text-black bg-blue-500 flex flex-col items-center p-4 capitalize my-4 rounded-xl gap-3 border-none active:scale-95 hover:opacity-30 hover: border-black w-40"
        >
          <p className="text-sm font-normal text-white bold">
            {item.name} <hr />
          </p>
          <p className="text-3xl font-bold text-white ">{item.numbers}</p>
        </div>
      ))}
    </div>
  );
}
export default Cards;
