import H1component from "../components/h1-component.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { IoHomeOutline } from "react-icons/io5";
import { MdOutlineContactSupport } from "react-icons/md";
import { MdOutlineContactPhone } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { BiLogIn } from "react-icons/bi";

function MessNav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-[#3b6fd8] flex justify-between min-h-16 w-full gap-2 sm:gap-4 text-sm sm:text-lg items-center text-white font-bold px-2 sm:px-3">
      <div className="navbarLeft flex items-center p-2 sm:p-3 gap-2 sm:gap-4">
        <div className="imgContainer h-10 sm:h-16">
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

        <NavLink
          to={"/login"}
          onClick={(event) => {
            if (!user) return;
            event.preventDefault();
            logout();
            navigate("/login");
          }}
        >
          <div className="hover:scale-105  cursor-pointer">
            <div className=" flex gap-2 items-center">
              {user ? `Log out (${user.role})` : "Log in"}
              <BiLogIn />
            </div>
          </div>
        </NavLink>
      </div>

      <div className="block lg:hidden pr-3 text-xl">
        <NavLink to="/menu">
          <FontAwesomeIcon icon={faBars} />
        </NavLink>
      </div>
    </nav>
  );
}
export default MessNav;
