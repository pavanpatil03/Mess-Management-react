import { Routes, Route } from "react-router-dom";
import Login from "./components/LogIn.jsx";
import Home from "./components/home.jsx";
import About from "./components/About.jsx";
import Settings from "./components/Settings.jsx";
import Contact from "./components/Contact.jsx";
import Members from "./components/members.jsx";
import NewMemberAdd from "./components/NewMemberAdd.jsx";
import MenuBar from "./components/MenuBar.jsx";
import SignIn from "./components/SignIn.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/about" element={<About />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/member" element={<Members />} />
      <Route path="/addmember" element={<NewMemberAdd />} />
      <Route path="/menu" element={<MenuBar />} />
      <Route path="/signin" element={<SignIn />} />
     
    </Routes>
  );
}

export default App;
