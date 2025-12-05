import './app.css'
import type { Dispatch, SetStateAction } from "react";

export default function Decrementor(
    {
        tuggleid,
        setIndebt,
        Indebt
    }:
        {
            tuggleid?: Number;
            setIndebt?: Dispatch<SetStateAction<boolean>>;
            Indebt?: boolean,
        }
) {

    return (
        <div className={``}>
            {/* <input type="checkbox" id={`toggleSwitch-${tuggleid}`} className={`switch_checkbox `} />
            <label htmlFor={`toggleSwitch-${tuggleid}`} onClick={() => setIndebt?.(prev => !prev)} className={`switch_label`}></label> */}
            {/* <div className="w-[2.66vw]  rounded-[0.827vw] bg-[#C0CCD9] border-[.1vw]">
                <div className="w-[1.3vw] h-[1.3vw] rounded-[50%] bg-[#ffffff] p-[.1vw]"></div>
            </div> */}
            <div onClick={() => setIndebt?.(prev => !prev)} className={`w-[2.66vw]  rounded-[0.827vw]  border-[.1vw] flex cursor-pointer transition-all duration-300  ${Indebt ? "justify-end bg-[#0085F9]" : "justify-start bg-[#C0CCD9]"} `}>
                <div className={`w-[1.3vw] h-[1.3vw] rounded-[50%] bg-[#ffffff] p-[.1vw] ${Indebt ? "shadow-[0_0_8px_2px_#0085F9]" : ""}`}></div>
            </div>
        </div>

    );
}
