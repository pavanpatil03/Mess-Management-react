import { useState } from "react";
import { Navigate, NavLink, useNavigate } from "react-router-dom";
import MessNav from "./messNav";
import Footer from "./footer";
import { useAuth } from "../context/useAuth";
import { DEMO_ACCOUNTS } from "../mock-data/seed";

function Login() {
  const navigate = useNavigate();
  const { user, login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");

  if (user) return <Navigate to="/" replace />;

  async function handleLogin(e) {
    e.preventDefault();
    if (!username || !password) {
      setFormError("Please enter username and password");
      return;
    }
    try {
      await login(username, password);
      navigate("/");
    } catch (loginError) {
      setFormError(loginError.message || "Invalid username or password");
    }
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
          <h1 className="text-2xl font-bold text-center mb-6">Mess Management System</h1>

          <input
            className="p-3 border rounded w-full mb-4"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="p-3 border rounded w-full mb-4"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {formError && <p className="text-red-600 text-sm mb-3">{formError}</p>}

          <button className="bg-blue-600 text-white w-full py-3 rounded">Login</button>
          <NavLink to="/signin" className="text-blue-700">
            {" "}
            new user? sign in here.
          </NavLink>
          <div className="mt-4 text-sm text-slate-600 space-y-1">
            <p className="font-semibold text-slate-700">Demo accounts</p>
            {DEMO_ACCOUNTS.filter((account) => account.status === "Active").map((account) => (
              <p key={account.username}>
                {account.role[0].toUpperCase() + account.role.slice(1)}: {account.username} / {account.password}
              </p>
            ))}
          </div>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default Login;
