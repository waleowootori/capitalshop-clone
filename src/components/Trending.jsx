import { trending } from "../data";
import { lnks } from "../data";

const Trending = () => {
  return (
    <div className="relative">
      <p className="text-[35px] font-[500] font-[jost] text-gray-800 absolute top-[-110px] left-20">
        Trending This Week
      </p>
      <div className="flex justify-center items-start absolute right-20 bottom-115 text-[17px] font-[jost] space-x-9 font-[500]">
        {lnks.map(({ id, text, href }) => (
          <div key={id}>
            <a
              className={
                id === 1
                  ? "text-red-500 underline underline-offset-35 decoration-red-500 decoration-5"
                  : ""
              }
            >
              {text}
            </a>
          </div>
        ))}
      </div>
      <div className="text-center text-black ">
        <div className="grid grid-cols-4 gap-6 justify-center items-center px-20 mt-70 mb-30">
          {trending.map(({ id, img }) => (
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
    </div>
  );
};

export default Trending;
