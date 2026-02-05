import H1component from "./h1-component.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

function MessNav() {
  return (
    <nav className="bg-[#3b6fd8] flex justify-between h-17 w-full gap-8 text-lg items-center text-white font-bold overflow-hidden mb-4">
      <div className="navbarLeft flex items-center p-4 gap-4">
        <div className="imgContainer h-17">
          <H1component />
        </div>
        <a href="#" className="hover:scale-105 cursor-pointer hidden lg:block">
          Home
        </a>
        <a
          href="#"
          className="hover:scale-105  cursor-pointer  hidden lg:block "
        >
          About
        </a>
        <a href="#" className="hover:scale-105 cursor-pointer  hidden lg:block">
          Contact us
        </a>
      </div>
      <div className="hidden lg:flex items-center p-4 gap-8 justify-center">
        <p className="hover:scale-105  cursor-pointerk">Settings</p>
        <p className="hover:scale-105  cursor-pointer">Log in</p>
      </div>
      <div className="block lg:hidden">
        <FontAwesomeIcon icon={faBars} />
      </div>
    </nav>
  );
}
export default MessNav;
