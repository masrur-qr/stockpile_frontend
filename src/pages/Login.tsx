import LoginPicture from "../../public/images/login.png";
import ConsoleLogo from "../../public/images/console.png";
import { Link } from "react-router";

export default function Login() {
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
        <div className="bg-[#FFFFFF] w-[24.271vw] h-[18.906vw] border-[0.104vw] border-[#000] rounded-[0.521vw] p-[3.125vw]">
          <input
            className="w-[18.021vw] h-[2.604vw] border-[0.104vw] rounded-[0.26vw] px-[1.563vw] mb-[0.781vw]"
            type="text"
            placeholder="Login"
          />
          <input
            className="w-[18.021vw] h-[2.604vw] border-[0.104vw] rounded-[0.26vw] px-[1.563vw] mb-[0.521vw]"
            type="password"
            placeholder="Password"
          />
          <Link
            to={"/admin/dashboard"}
            className="block no-underline text-[#7F7F7F] text-end text-[0.781vw] mb-[2.604vw]"
          >
            Forgot your password?
          </Link>
          <button className="bg-[#0085F9] text-[#fff] border-none w-[18.021vw] h-[2.604vw] text-[1.042vw] font-semibold rounded-[0.26vw]">
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
