import { useState } from "react";

export default function ProductsFilter() {
  const [activeFilter, setActiveFilter] = useState<string>("barCode"); // Default active filter

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter);
  };

  return (
    <div className="flex items-center gap-[2.083vw]">
      <div
        className={`bg-transparent text-[#0085F9] text-[0.729vw] font-[600] px-[2.083vw] border-b-2 py-[0.703vw] cursor-pointer transition duration-300 ease-in-out ${
          activeFilter === "barCode"
            ? "border-[#0085F9]"
            : "border-[transparent]"
        }`}
        onClick={() => handleFilterClick("barCode")}
      >
        Bar Code
      </div>
      <div
        className={`bg-transparent text-[#0085F9] text-[0.729vw] font-[600] px-[2.083vw] border-b-2 py-[0.703vw] cursor-pointer transition duration-300 ease-in-out ${
          activeFilter === "code" ? "border-[#0085F9]" : "border-[transparent]"
        }`}
        onClick={() => handleFilterClick("code")}
      >
        Code
      </div>
      <div
        className={`bg-transparent text-[#0085F9] text-[0.729vw] font-[600] px-[2.083vw] border-b-2 py-[0.703vw] cursor-pointer transition duration-300 ease-in-out ${
          activeFilter === "weight"
            ? "border-[#0085F9]"
            : "border-[transparent]"
        }`}
        onClick={() => handleFilterClick("weight")}
      >
        Weight
      </div>
    </div>
  );
}
