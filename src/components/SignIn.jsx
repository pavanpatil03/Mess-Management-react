import signin from "../assets/signin.avif";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import MessNav from "./messNav";
import Footer from "./footer";
import { useAuth } from "../context/useAuth";

export default function SignIn() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [userName, setUserName] = useState("");
  const [pass, setPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  async function handleOnSubmit(e) {
    e.preventDefault();
    if (!name || !userName || !pass || !confirmPass) {
      alert("Please fill all fields");
      return;
    }
    if (pass !== confirmPass) {
      alert("Passwords do not match");
      return;
    }
    try {
      await register({ name, username: userName, password: pass });
      alert("Sign in completed. You can now log in.");
      navigate("/login");
    } catch (registerError) {
      alert(registerError.message || "Unable to sign in");
    }
  }

  return (
    <>
      {" "}
      <MessNav />
      <div className="flex flex-col lg:flex-row bg-amber-900 min-h-[80vh]">
        <div className="w-full lg:w-[50%] bg-white border-black p-4 m-2 sm:m-4 rounded-2xl">
          <h1 className="text-black text-2xl sm:text-4xl font-extrabold">Hello!</h1>
          <form
            onSubmit={handleOnSubmit}
            className="flex flex-col gap-4 sm:gap-6 p-2 sm:p-6 h-full"
          >
            <input
              type="text"
              placeholder="Enter your Name"
              className="p-2 border border-gray-300 rounded-md w-full sm:w-[80%] mt-4"
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Enter your Username"
              className="p-2 border border-gray-300 rounded-md w-full sm:w-[80%]"
              onChange={(e) => setUserName(e.target.value)}
            />
            <input
              type="password"
              placeholder="Enter password"
              className="p-2 border border-gray-300 rounded-md w-full sm:w-[80%]"
              onChange={(e) => setPass(e.target.value)}
            />
            <input
              type="password"
              placeholder="confirm password"
              className="p-2 border border-gray-300 rounded-md w-full sm:w-[80%]"
              onChange={(e) => setConfirmPass(e.target.value)}
            />
            <button
              type="submit"
              className="bg-blue-700 rounded-2xl p-2 text-white w-full sm:w-[80%]"
            >
              Sign In
            </button>

            <NavLink to="/login" className="text-blue-700">
              {" "}
              already signed in? Login here.
            </NavLink>
          </form>
        </div>
        <div
          className="hidden lg:flex justify-center items-center w-[50%] min-h-[90vh] border-black rounded-2xl p-4 m-4 bg-linear-to-br from-purple-500 to-pink-500"
        >
          <img
            src={signin}
            alt="illustration image"
            className="w-[90%]  object-cover rounded-2xl "
          />
        </div>
      </div>
      <Footer />
    </>
  );
}
