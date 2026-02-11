import React from "react";
import { youmaylikeData } from "../data";

export const Youmaylike = () => {
  return (
    <div className="text-center text-black">
      <p className="font-[jost] text-[33px] font-[500] text-gray-800 mt-27">
        You May Like
      </p>
      <div className="grid grid-cols-4 gap-6 justify-center items-center px-20 mt-10 mb-30">
        {youmaylikeData.map(({ id, img }) => (
          <div key={id}>
            <img src={img} alt="image" />
            <div className="mt-6 font-[jost]">
              <p>Cashmere Tank + Bag</p>
              <p className="text-gray-500 font-[jost] font-medium mt-2">
                $98 <span className="line-through ">$120.00</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Youmaylike;
