import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faFacebook,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <div className="flex justify-between items-center h-[12vh] w-full bg-[#1E3A8A] px-8 mt-4">
      <div className="flex items-center gap-4 text-white">
        <p className="text-lg font-bold cursor-pointer">Contact us</p>
        <p className="text-lg font-bold cursor-pointer">About us</p>
      </div>

      <div className="flex items-center gap-4 text-white text-xl">
        <FontAwesomeIcon
          icon={faInstagram}
          className="hover:text-pink-400 cursor-pointer"
        />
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
