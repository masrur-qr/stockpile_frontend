import SearchIcon from "../../../public/images/search.svg";

export default function Search() {
  return (
    <div className="relative">
      <img
        src={SearchIcon}
        alt=""
        className="w-[1.042vw] h-[1.042vw] absolute top-[0.313vw] left-[0.521vw]"
      />
      <input
        className="montserrat h-[1.667vw] w-[20.833vw] rounded-[156.25vw] border-none px-[3.125vw] placeholder:text-[0.625vw] placeholder:font-[600] placeholder:text-[#B3B3B3]"
        type="text"
        placeholder="Поиск..."
      />
    </div>
  );
}

