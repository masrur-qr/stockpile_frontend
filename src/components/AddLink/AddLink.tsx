import { Link } from "react-router";
import PlusIcon from "../../../public/images/plus-circle.svg";

export default function AddLink({ text, path }: {text: string, path: string}) {
  return (
    <h4 className="flex-2 border-[0.104vw] border-[#47B841] rounded-[1.042vw]">
      <Link
        to={path}
        className="text-[0.833vw] text-[#47B841] flex items-center gap-[1.563vw] no-underline h-[4.688vw] min-w-[19.01vw] max-w-[39.063vw] px-[1.042vw]"
      >
        <img className="w-[2.604vw] h-[2.604vw]" src={PlusIcon} alt="" />
        <span>{text}</span>
      </Link>
    </h4>
  );
}
