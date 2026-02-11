import { SlMagnifier } from "react-icons/sl";
import { LuUserRound } from "react-icons/lu";
import { secondNavBar } from "../data.js";
import { PiShoppingCartLight } from "react-icons/pi";
import logo from "../../public/logo.png";

const NavTwo = () => {
  const iconSize = 27;
  return (
    <>
      <header className="#white ">
        <nav className="flex items-center flex-grow text-[15px] ml-[-70px] ">
          <ul className="flex justify-center flex-grow space-x-11 items-start mt-[50px] mb-5 font-bold">
            <li>
              <a href="">
                <img src={logo} alt="logo" className="mt-[-14px] " />
              </a>
            </li>
            {secondNavBar.map((item) => {
              return (
                <li key={item.id}>
                  <a href={item.href}>{item.text}</a>
                </li>
              );
            })}
            <div className="flex space-x-6 mr-[-50px] ">
              <li>
                <a href="">{<SlMagnifier size={iconSize} />}</a>
              </li>
              <li>
                <a href="">{<LuUserRound size={iconSize} />}</a>
              </li>
              <li>
                <a href="">{<PiShoppingCartLight size={iconSize} />}</a>
              </li>
            </div>
          </ul>
        </nav>
      </header>

      <div className="flex justify-center items-center  ">
        <p className="text-[15px] font-[3px] text-white border-15 border-[#000000] w-full bg-black text-center">
          Sale Up To 50% Biggest Discounts. Hurry! Limited Period Offer{" "}
          <a href="" className="underline underline-offset-8 ">
            Shop Now!
          </a>
        </p>
      </div>
    </>
  );
};

export default NavTwo;
