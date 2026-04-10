import signin from "../assets/signin.avif";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import MessNav from "./messNav";
import Footer from "./footer";

export default function SignIn() {
  let [name, setName] = useState("");
  let [userName, setUserName] = useState("");
  let [pass, setPass] = useState("");

  const arrData = [{ name: { name }, userName: { userName }, pass: { pass } }];

  function handleOnChange() {
    console.log(name, userName, pass);
  }
  function handleOnSubmit(e) {
    e.preventDefault();
    handleOnChange(e);
  }

  return (
    <>
      {" "}
      <MessNav />
      <div className="flex bg-amber-900 h-[80%]">
        <div className=" w-full lg:w-[50%] bg-white border-black p-4 m-4 rounded-2xl">
          <h1 className="text-black text-4xl font-extrabold">hello!</h1>
          <form action="submit" className="flex flex-col gap-6 p-6 h-full">
            <input
              type="text"
              placeholder="Enter your Name"
              className="p-1 border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 w-[70%] mt-4"
              onChange={(e) => {
                setName = e.target.value;
              }}
            />
            <input
              type="text"
              placeholder="Enter your Username"
              className="p-1 border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 w-[70%]"
              onChange={(e) => {
                setUserName = e.target.value;
              }}
            />
            <input
              type="password"
              placeholder="Enter password"
              className="p-1 border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 w-[70%]"
              onChange={(e) => {
                setPass = e.target.value;
              }}
            />
            <input
              type="password"
              placeholder="confirm password"
              className="p-1 border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 w-[70%]"
              onChange={(e) => {
                setPass = e.target.value;
              }}
            />
            <button
              type="submit"
              className="bg-blue-700 rounded-2xl p-2 w-[70%]"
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
          className="hidden lg:block flex justify-center items-center w-[50%] min-h-[90vh] border-black rounded-2xl p-4 m-4 bg-linear-to-br
        from-purple-500
        to-pink-500 "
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
