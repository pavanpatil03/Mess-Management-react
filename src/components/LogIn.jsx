import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MessNav from "./messNav";
import Footer from "./footer";
import { NavLink } from "react-router-dom";
function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }
    navigate("/");
  }

  return (
    <>
      <MessNav />
      <div
        className="min-h-[72vh] flex items-center justify-center bg-green-100 px-3 sm:px-4"
        style={{
          backgroundImage: "url('../assets/login.jpg')",
        }}
      >
        <form
          onSubmit={handleLogin}
          className="bg-white p-6 sm:p-10 rounded-xl shadow w-full sm:w-[90%] md:w-[55%] lg:w-[35%]"
        >
          <h1 className="text-2xl font-bold text-center mb-6">
            Mess Management System
          </h1>

          <input
            className="p-3 border rounded w-full mb-4"
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="p-3 border rounded w-full mb-4"
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="bg-blue-600 text-white w-full py-3 rounded">
            Login
          </button>
          <NavLink to="/signin" className="text-blue-700">
            {" "}
            new user? sign in here.
          </NavLink>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default Login;
