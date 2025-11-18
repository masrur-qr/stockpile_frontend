import LoginPicture from "../../public/images/login.png";
import ConsoleLogo from "../../public/images/console.png";
import { Link, useNavigate } from "react-router";
import { useState } from "react";

export default function Login() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:3232/login", {
        method: "POST",
        mode: "cors", // allow cross-origin requests
        credentials: "include", // send/receive cookies if server uses them
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          login,
          password,
        }),
      });

      if (response.ok) {
        // Redirect to dashboard on successful login
        navigate("/admin/dashboard");
      } else {
        // Handle error case
        alert("Login failed. Please check your credentials.");
      }
    } catch (error) {
      console.error("Error during login:", error);
      alert("An error occurred during login.");
    }
  };

  return (
    <div className="overflow-hidden flex items-center bg-[#F4F4F4]">
      <div className="w-[45.479vw] h-[100vh]">
        <img
          className="w-[100%] h-[100%]"
          src={LoginPicture}
          alt="LoginPicture"
        />
      </div>
      <div className="flex-2 flex flex-col items-center justify-center">
        <img
          className="w-[24.271vw] h-[6.076vw] mb-[4.479vw]"
          src={ConsoleLogo}
          alt="ConsoleLogo"
        />
        <form
          onSubmit={handleLogin}
          className="bg-[#FFFFFF] w-[24.271vw] border-[0.104vw] border-[#000] rounded-[0.521vw] p-[3.125vw]"
        >
          <input
            className="w-[18.021vw] h-[2.604vw] border-[0.104vw] rounded-[0.26vw] px-[1.563vw] mb-[0.781vw] placeholder:text-[0.781vw]"
            type="text"
            placeholder="Login"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
          />
          <input
            className="w-[18.021vw] h-[2.604vw] border-[0.104vw] rounded-[0.26vw] px-[1.563vw] mb-[0.521vw] placeholder:text-[0.781vw]"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Link
            to={"/admin/dashboard"}
            className="block no-underline text-[#7F7F7F] text-end text-[0.781vw] mb-[2.604vw]"
          >
            Forgot your password?
          </Link>
          <button
            type="submit"
            className="bg-[#0085F9] text-[#fff] border-none w-[18.021vw] h-[2.604vw] text-[1.042vw] font-semibold rounded-[0.26vw]"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
