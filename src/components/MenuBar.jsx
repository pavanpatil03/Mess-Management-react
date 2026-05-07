import H1component from "./h1-component";
import { NavLink } from "react-router-dom";

function MenuBar() {
  return (
    <div className="flex justify-end w-full min-h-screen">
      <div className="bg-[#3b6fd8] w-[75%] sm:w-1/2 lg:w-1/4 h-full text-white text-lg sm:text-xl p-6 sm:p-8 gap-4 flex font-bold flex-col">
        <H1component />

        <NavLink to="/">Dashboard </NavLink>
        <NavLink to="/addmember">Add Member </NavLink>
        <NavLink to="/member">Manage Members </NavLink>
        <NavLink to="/settings">Setting </NavLink>
        <NavLink to="/">Monthly Report </NavLink>
        <NavLink to="/login">Log In</NavLink>
      </div>
    </div>
  );
}
export default MenuBar;
