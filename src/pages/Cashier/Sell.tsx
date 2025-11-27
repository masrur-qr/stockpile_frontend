// Icons
import search_icon from "../../../public/cashier-images/search.svg";
import search_submit_icon from "../../../public/cashier-images/searchsubmit.svg";
import delete_icon from "../../../public/cashier-images/deleteicon.svg";
import P1 from "../../../public/cashier-images/Polygon1.svg";
import P2 from "../../../public/cashier-images/Polygon2.svg";

import Switch from "react-switch";
import { useState } from "react";

export default function Sell() {
  const [checked, setChecked] = useState(false);
  return (
    <div className="flex flex-col justify-between h-full w-full gap-[26px]">

      <div className="w-full flex justify-center gap-[1.042vw]">
        <div className="relative">
          <img src={search_icon} className="absolute w-[1.042vw] left-[15px] top-[7px]" alt="" />
          <input
            type="search"
            placeholder="Search or scan product code"
            className="w-[23.854vw] h-[32px] px-[3.042vw] py-[0.313vw] rounded-[2.604vw] border-2 border-[#B3B3B3] placeholder:text-[0.677vw]"
          />
        </div>
        <button className="flex items-center justify-between px-[1.042vw] w-[5.625vw] h-[32px] bg-[#FFFFFF] rounded-[2.604vw] border-2 border-[#B3B3B3]">
          <img src={search_submit_icon} className="w-[1.042vw] " alt="" />
          <p className="font-[600] text-[0.773vw] text-[#5F6073]">Add</p>
        </button>
      </div>

      <div className="bg-[#FFFFFF] h-[307px] rounded-[0.729vw] p-[30px]">
        <div className="flex w-full text-[13px] justify-between font-[600] text-[#5F6073] border-b-2 border-[#B3B3B3] py-[5px]">
          <p className="w-[10.417vw]">Product Name</p>
          <div className="flex gap-[.5vw] w-[10.417vw]">
            <p>Price</p>
            <p className="text-[#0085F9] font-[500]">‘Somoni’</p>
          </div>
          <p className="w-[10.417vw]">Amount</p>
          <p className="text-end w-[10.417vw]">Action</p>
        </div>
        <div className="max-h-[221px] overflow-y-auto pr-[10px] scrollbar-gutter-stable">
          <div className="flex text-[12px] justify-between items-center border-b-2 border-[#B3B3B3] py-[10px] hover:border-[#0085F9]">
            <div className="w-[10.417vw] h-[24px] flex items-center">
              <p className="">colla large</p>
            </div>
            <div className="w-[10.417vw] h-[24px] flex items-center">
              <p className="w-[10.417vw]">50</p>
            </div>
            <div className="w-[10.417vw] h-[24px]">sda</div>
            <div className="flex justify-end w-[24px] h-[24px]">
              <img src={delete_icon} alt="" />
            </div>
          </div>
          <div className="flex text-[12px] justify-between items-center border-b-2 border-[#B3B3B3] py-[10px] hover:border-[#0085F9]">
            <div className="w-[10.417vw] h-[24px] flex items-center">
              <p className="">colla large</p>
            </div>
            <div className="w-[10.417vw] h-[24px] flex items-center">
              <p className="w-[10.417vw]">50</p>
            </div>
            <div className="w-[10.417vw] h-[24px]">sda</div>
            <div className="flex justify-end w-[24px] h-[24px]">
              <img src={delete_icon} alt="" />
            </div>
          </div>
          <div className="flex text-[12px] justify-between items-center border-b-2 border-[#B3B3B3] py-[10px] hover:border-[#0085F9]">
            <div className="w-[10.417vw] h-[24px] flex items-center">
              <p className="">colla large</p>
            </div>
            <div className="w-[10.417vw] h-[24px] flex items-center">
              <p className="w-[10.417vw]">50</p>
            </div>
            <div className="w-[10.417vw] h-[24px]">sda</div>
            <div className="flex justify-end w-[24px] h-[24px]">
              <img src={delete_icon} alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#FFFFFF] rounded-[0.729vw] p-[20px] flex flex-col gap-[20px]">
        <div className="flex flex-col">
          <div className="flex justify-between  border-b-2 border-[#B3B3B3] py-[10px]">
            <p className="w-[10.417vw] h-[24px] font-[600] text-[#5F6073] text-[20px]">Total</p>
            <p className="w-[10.417vw] h-[24px] font-[600] text-[#5F6073] text-[13px] ">Payment method</p>
            <p className="w-[10.417vw] h-[24px] font-[600] text-[#5F6073] text-[13px]  text-end">In debt</p>
          </div>
          <div className="flex justify-between items-center py-[10px] border-b-2 border-[#B3B3B3]">
            <p className="w-[10.417vw] h-[24px] text-[#0085F9] text-[20px] font-[600]">23234</p>
            <form className="w-[10.417vw] h-[24px] flex gap-[1.042vw]">
              <label htmlFor="cash" className="flex text-[12px] items-center gap-[0.26vw] text-[#5F6073] cursor-pointer">
                <input
                  id="cash"
                  name="payment"
                  type="radio"
                  className="accent-[#0085F9]"
                />
                Cash
              </label>

              <label htmlFor="transfer" className="flex items-center text-[12px] gap-[0.26vw] text-[#5F6073] cursor-pointer">
                <input
                  id="transfer"
                  name="payment"
                  type="radio"
                  className="accent-[#0085F9]"
                />
                Transfer
              </label>
            </form>
            <div className="w-[10.417vw]  h-[24px] flex justify-end">
              <Switch
                onChange={setChecked}
                checked={checked}
                checkedIcon={false}
                uncheckedIcon={false}
                onColor="#0085F9"                 // track color ON
                offHandleColor="#ffffff"          // knob color OFF
                onHandleColor="#ffffff"           // knob color ON
                height={24}
                width={50}
              handleDiameter={24}

              />
            </div>
          </div>
        </div>
        <button className="h-[48px] border-none bg-[#47B841] rounded-[5px] text-[1.302vw] text-[#ffff] font-[500]"> Save</button>
      </div>
    </div>
  );
}
