import type { Dispatch, SetStateAction } from "react";

export default function Input({
  label,
  size,
  placeholder,
  value,
  setValue,
}: {
  label?: string;
  size?: string;
  placeholder?: string;
  value?: string;
  setValue?: Dispatch<SetStateAction<string>>;
}) {
  return (
    <div>
      <label className="text-[#5F6073] font-[600] text-[0.938vw]" htmlFor="">
        {label}
      </label>
      <div className="relative">
        {placeholder != undefined ? (
          <span className="absolute top-[10px] left-[15px] text-[0.833vw] text-[#0083F4]">
            {placeholder}
          </span>
        ) : (
          ""
        )}
        <input
          value={value}
          onChange={(e) => setValue && setValue(e.target.value)}
          type="text"
          className={`
            ${size == "large" ? "w-[60.417vw]" : ""} 
            ${size == "medium" ? "w-[35.938vw]" : ""} 
            ${placeholder == "+992" ? "pl-[2.865vw]" : ""} 
            text-[0.833vw] text-[#0083F4] block border-[1.4px] border-[#0085F9] h-[2.292vw] px-[1.042vw] mt-[0.521vw] rounded-[0.26vw] focus:outline-[#47B841]`}
        />
      </div>
    </div>
  );
}
