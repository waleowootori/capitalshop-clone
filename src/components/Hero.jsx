import { heroSliderData } from "../data";

import heroImage from "../../public/h1_hero1.jpg";
import menfashion from "../../public/items1.jpg";
import womenfashion from "../../public/items2.jpg";
import babyfashion from "../../public/items3.jpg";

const Hero = () => {
  return (
    <div className="hero">
      <div className="relative">
        <img
          src={heroImage}
          alt="hero image"
          className="w-screen h-screen object-cover"
        />
        <div className="hero__content absolute top-[45%] left-[30%] -translate-x-1/2 -translate-y-1/2 text-black text-center w-full px-4 leading-[2.5]">
          <h2 className="hero__title text-[55px] text-red-600 font-extralight font-[sacramento] mb-[-30px] ">
            Fashion Sale
          </h2>
          <p className="font-[jost] text-6xl font-[450] mb-2">
            Minimal Menz Style
          </p>
          <p className="hero__description text-center text-wrap ml-3 leading-[28px] text-gray-500 text-[17px] font-[system-ui]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo
            <br />
            voluptate, quae, fugiat quas, quidem voluptas voluptatem
            <br />
            consequatur facere!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 px-20 mt-6 mb-5 ">
        {[menfashion, womenfashion, babyfashion].map((img, id) => (
          <div key={id} className="relative w-full rounded overflow-hidden">
            <img src={img} alt="" className="w-full" />
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-6 px-20 mb-20 text-center mt-[-90px] drop-shadow-2xl text-amber-50 font-[jost] text-[27px] font-[500]">
        <p>Men's Fashion</p>
        <p>Women's Fashion</p>
        <p>Baby's Fashion</p>
      </div>
    </div>
  );
};

export default Hero;
