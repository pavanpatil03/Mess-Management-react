import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink } from "react-router-dom";
import {
  faInstagram,
  faFacebook,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <div className="flex justify-between items-center h-[12vh] w-full bg-[#1E3A8A] px-8">
      <div className="flex items-center gap-4 text-white">
        &copy; All rights reserved 2026
      </div>

      <div className="flex items-center gap-4 text-white text-xl">
        <NavLink to="https://www.instagram.com/pavann_patill/">
          <FontAwesomeIcon
            icon={faInstagram}
            className="hover:text-pink-400 cursor-pointer"
          />
        </NavLink>

        <FontAwesomeIcon
          icon={faFacebook}
          className="hover:text-blue-400 cursor-pointer"
        />
        <FontAwesomeIcon
          icon={faTwitter}
          className="hover:text-sky-400 cursor-pointer"
        />
      </div>
    </div>
  );
}

export default Footer;
