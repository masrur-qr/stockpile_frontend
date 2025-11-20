import SearchIcon from "../../../public/images/search.svg";

export default function Search() {
  return (
    <div className="relative inline-block">
      {/* Search Icon */}
      <img
        src={SearchIcon}
        alt="Search icon"
        className="
          absolute 
          left-[0.8vw] 
          top-1/2 
          -translate-y-1/2 
          w-[1vw] 
          h-[1vw]
         
        "
      />

      {/* Input Field */}
      <input
        type="text"
        placeholder="Поиск..."
        className="
          montserrat
          border-none
          rounded-full
          bg-[white]
          placeholder:text-[#B3B3B3]
          placeholder:font-[600]
          text-[0.625vw]
          h-[1.667vw]
          w-[20.833vw]
          pl-[3vw]
          pr-[1vw]
          sm:w-[220px]
          sm:h-[36px]
          sm:text-[12px]
          sm:pl-[36px]
          sm:pr-[12px]
          md:w-[18vw]
          md:h-[2vw]
          focus:outline-none
        "
      />
    </div>
  );
}
