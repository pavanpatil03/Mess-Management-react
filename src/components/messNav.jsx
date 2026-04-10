import H1component from "../components/h1-component.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { useNavigate, NavLink } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import { MdOutlineContactSupport } from "react-icons/md";
import { MdOutlineContactPhone } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { BiLogIn } from "react-icons/bi";

function MessNav() {
  const navigate = useNavigate();

  return (
    <nav className="bg-[#3b6fd8] flex justify-between h-17 w-full gap-10 text-lg items-center text-white font-bold overflow-hidden ">
      <div className="navbarLeft flex items-center p-4 gap-4">
        <div className="imgContainer h-17">
          <H1component />
        </div>
        <NavLink
          to={"/"}
          className="hover:scale-105 cursor-pointer hidden lg:block "
        >
          <div className=" flex gap-2 items-center">
            {" "}
            Home <IoHomeOutline />
          </div>
        </NavLink>
        <NavLink
          to={"/about"}
          className="hover:scale-105  cursor-pointer  hidden lg:block "
        >
          <div className=" flex gap-2 items-center">
            {" "}
            About
            <MdOutlineContactSupport />
          </div>
        </NavLink>
        <NavLink
          to={"/contact"}
          className="hover:scale-105 cursor-pointer  hidden lg:block"
        >
          <div className=" flex gap-2 items-center">
            Contact us
            <MdOutlineContactPhone />
          </div>
        </NavLink>
      </div>
      <div className="hidden lg:flex items-center p-4 gap-8 justify-center">
        <NavLink to={"/settings"} className="hover:scale-105  cursor-pointerk">
          <div className=" flex gap-2 items-center">
            {" "}
            Settings
            <IoSettingsOutline />
          </div>
        </NavLink>

        <NavLink to={"/login"}>
          <p className="hover:scale-105  cursor-pointer">
            <div className=" flex gap-2 items-center">
              Log in
              <BiLogIn />
            </div>
          </p>
        </NavLink>
      </div>

      <div className="block lg:hidden">
        <NavLink to="/menu">
          <FontAwesomeIcon icon={faBars} />
        </NavLink>
      </div>
    </nav>
  );
}
export default MessNav;
