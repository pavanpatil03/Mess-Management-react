import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./components/LogIn.jsx";
import Home from "./components/home.jsx";
import About from "./components/About.jsx";
import Settings from "./components/Settings.jsx";
import Contact from "./components/Contact.jsx";
import Members from "./components/members.jsx";
import MenuBar from "./components/MenuBar.jsx";
import SignIn from "./components/SignIn.jsx";
import MessNav from "./components/messNav.jsx";
import Footer from "./components/footer.jsx";
import NewMemberAdd from "./components/NewMemberAdd.jsx";
import MonthlyReport from "./components/MonthlyReport.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useMessData } from "./context/useMessData.js";

function MembersPage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <MessNav />
      <Members />
      <Footer />
    </div>
  );
}

function AddMemberPage() {
  const navigate = useNavigate();
  const { createMember } = useMessData();

  return (
    <NewMemberAdd
      onSubmitClick={async (name, contact, date) => {
        const created = await createMember(name, contact, date);
        if (created) navigate("/");
        return created;
      }}
    />
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/about" element={<About />} />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />
      <Route path="/contact" element={<Contact />} />
      <Route
        path="/member"
        element={
          <ProtectedRoute>
            <MembersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/addmember"
        element={
          <ProtectedRoute allowedRoles={["admin", "staff"]}>
            <AddMemberPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/menu"
        element={
          <ProtectedRoute>
            <MenuBar />
          </ProtectedRoute>
        }
      />
      <Route path="/signin" element={<SignIn />} />
      <Route
        path="/report"
        element={
          <ProtectedRoute>
            <MonthlyReport />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
