import { Link, Outlet } from "react-router";

import AdminAvatar from "../../../public/admin-images/avatar.png";
import { useState } from "react";


export default function CashierLayout() {
  const [Active ,setActive] = useState(1)
console.log(Active);

  return (
    <div className="  flex items-start flex-col gap-[1.182vw] py-[1.773vw] px-[3.546vw] bg-[#F3F4FF]">
      <div className="w-full h-fit flex justify-end">
        <div className="flex items-center gap-[0.469vw]">
          <img
            src={AdminAvatar}
            className="w-[2.955vw] h-[2.955vw]"
            alt=""
          />
          <div>
            <h1 className="text-[0.729vw] text-[#5F6073]">Masrur</h1>
            <p className="text-[0.573vw] text-[#5F6073]">ghost@gmail.com</p>
          </div>
        </div>
      </div>

      <div className="bg-[#FFFFFF] w-full px-[1.773vw] items-center py-[0.887vw] flex rounded-[10px]">
        <Link to={"/cashier/sell"} onClick={() => {setActive(1)}} className={`${Active==1 ? "border-[#0085F9]  border-b-[.2vw]" : "border-[#0085f900]"} group no-underline w-[18.073vw] h-[2.364vw] flex items-center justify-center border-b-[.1vw]  hover:border-[#0085F9]`}>
          <h1 className={`${Active==1 ? "text-[#0085F9]":"text-[#5F6073]"} font-bold text-[1.182vw]  group-hover:text-[#0085F9]`}>Sell</h1>
        </Link>

        <Link to={"/cashier/return"} onClick={() => {setActive(2)}} className={`${Active==2 ? "border-[#0085F9]  border-b-[.2vw]" : "border-[#0085f900]"} group no-underline w-[18.073vw] h-[2.364vw] flex items-center justify-center border-b-[.1vw]  hover:border-[#0085F9]`}>
          <h1 className={`${Active==2 ? "text-[#0085F9]":"text-[#5F6073]"} font-bold text-[1.182vw]  group-hover:text-[#0085F9]`}>Return</h1>
        </Link>

        <Link to={"/cashier/bebts"} onClick={() => {setActive(3)}} className={`${Active == 3? "border-[#0085F9]  border-b-[.2vw]" : "border-[#0085f900]"} group no-underline w-[18.073vw] h-[2.364vw] flex items-center justify-center border-b-[.1vw] hover:border-[#0085F9]`}>
          <h1 className={`${Active==3 ? "text-[#0085F9]":"text-[#5F6073]"} font-bold text-[1.182vw]  group-hover:text-[#0085F9]`}>Debts</h1>
        </Link>

        <Link to={"/cashier/remaining"} onClick={() => {setActive(4)}} className={`${Active == 4? "border-[#0085F9]  border-b-[.2vw]" : "border-[#0085f900]"} group no-underline w-[18.073vw] h-[2.364vw] flex items-center justify-center border-b-[.1vw]  hover:border-[#0085F9]`}>
          <h1 className={`${Active==4 ? "text-[#0085F9]":"text-[#5F6073]"} font-bold text-[1.182vw]  group-hover:text-[#0085F9]`}>Remaining</h1>
        </Link>

        <Link to={"/"} onClick={() => {setActive(5)}} className={`${Active== 5 ? "border-[#0085F9]  border-b-[.2vw]" : "border-[#0085f900]"} group no-underline w-[18.073vw] h-[2.364vw] flex items-center justify-center border-b-[.1vw]  hover:border-[#0085F9]`}>
          <h1 className={`${Active==5 ? "text-[#0085F9]":"text-[#5F6073]"} font-bold text-[1.182vw] group-hover:text-[#0085F9]`}>Close Shift</h1>
        </Link>
      </div>

      <Outlet />
    </div>

  );
}
