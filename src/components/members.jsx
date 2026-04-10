import { useState, useContext } from "react";
import { DataMembers } from "../store/Members-store";

const Members = () => {
  const DataOfMembers = useContext(DataMembers);

  const [activeIndex, setActiveIndex] = useState(null);
  const [checked, setChecked] = useState(null);

  const handleOnClick = (idx, items) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  return (
    <div className="h-full w-full flex justify-center items-center overflow-hidden mb-4">
      <div className="flex flex-col w-3/4 border-2 border-gray-500 rounded-xl overflow-hidden">
        <div className="bg-gray-50 flex justify-center items-center text-xl font-medium p-3">
          <p className="text-indigo-400">Today's Dinner Status</p>
        </div>

        <hr />
        {DataOfMembers.map((items, idx) => (
          <div
            key={idx}
            onClick={() => {
              handleOnClick(idx, items);
            }}
            className={`flex items-center p-3 border-b last:border-b-0 cursor-pointer
              ${
                activeIndex === idx
                  ? "bg-green-600 text-white"
                  : "bg-gray-50 hover:bg-gray-200"
              }`}
          >
            <p
              className="flex-1 text-lg font-medium text-center truncate"
              id={idx}
            >
              {items.name}
            </p>

            <div className="w-12 flex justify-center">
              <input
                type="checkbox"
                id="chk"
                checked={checked}
                onChange={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Members;
