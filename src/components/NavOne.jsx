import { MdOutlineFacebook } from "react-icons/md";
import { IoLogoInstagram } from "react-icons/io";
import { IoLogoTwitter } from "react-icons/io";
import { TiSocialLinkedin } from "react-icons/ti";
import { FaYoutube } from "react-icons/fa6";
import { firstNavBar } from "../data.js";

const NavOne = () => {
  const iconSize = 17;

  return (
    <header className="#white ">
      <nav className="flex items-center flex-grow text-[13px] ml-18">
        <ul className="flex items-center justify-between w-full mt-[10px]">
          <div className="flex space-x-6">
            {firstNavBar.map((item) => (
              <li key={item.id}>
                <a href={item.href}>{item.text}</a>
              </li>
            ))}
          </div>
          <div className="flex space-x-7 mr-[-450px] ">
            <li>
              <a href="wishlist">My Wishlist</a>
            </li>
            <li>
              <a href="wishlist">Track Your Order</a>
            </li>
          </div>
          <div className="flex space-x-4 mr-20 ">
            <li>
              <a href="">{<MdOutlineFacebook size={iconSize} />}</a>
            </li>
            <li>
              <a href="">{<IoLogoInstagram size={iconSize} />}</a>
            </li>
            <li>
              <a href="">{<IoLogoTwitter size={iconSize} />}</a>
            </li>
            <li>
              <a href="">{<TiSocialLinkedin size={iconSize} />}</a>
            </li>
            <li>
              <a href="">{<FaYoutube size={iconSize} />}</a>
            </li>
          </div>
        </ul>
      </nav>
    </header>
  );
};

export default NavOne;
