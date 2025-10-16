import LoginPicture from "../../public/images/login.png";
import ConsoleLogo from "../../public/images/console.png";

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
      <div className="flex-2 flex items-center justify-center">
        <img className="w-[24.271vw] h-[6.076vw] " src={ConsoleLogo} alt="ConsoleLogo" />
      </div>
    </div>
  );
}
