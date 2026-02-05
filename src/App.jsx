import Home from "./home.jsx";
import ActiveMembers from "./Activemembers.jsx";
import NewMemberAdd from "./NewMemberAdd.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MenuBar from "./MenuBar.jsx";

function App() {
  return (
    <>
      <div className="topContainer flex justify-center items-center flex-col">
        {/* <Home /> */}
        {/* <MenuBar /> */}
        {/* <ActiveMembers /> */}
        <NewMemberAdd />
      </div>
    </>
  );
}
export default App;
