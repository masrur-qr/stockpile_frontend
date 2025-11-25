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
    <div className="flex flex-col h-full w-full gap-[1.042vw]">
      <div className="w-full flex justify-center gap-[1.042vw]">
        <div className="relative">
          <img src={search_icon} className="absolute w-[1.042vw] left-[15px] top-[7px]" alt="" />
          <input
            type="search"
            placeholder="Search or scan product code"
            className="w-[23.854vw] h-[1.667vw] px-[3.042vw] py-[0.313vw] rounded-[2.604vw] border-2 border-[#B3B3B3] placeholder:text-[0.677vw]"
          />
        </div>
        <button className="flex items-center justify-between px-[1.042vw] w-[5.625vw] h-[1.667vw] bg-[#FFFFFF] rounded-[2.604vw] border-2 border-[#B3B3B3]">
          <img src={search_submit_icon} className="w-[1.042vw] " alt="" />
          <p className="font-[600] text-[0.773vw] text-[#5F6073]">Add</p>
        </button>
      </div>
      <div className="bg-[#FFFFFF] rounded-[0.729vw] p-[1.563vw]">
        <div className="flex w-full justify-between font-[600] text-[#5F6073] border-b-2 border-[#B3B3B3] py-[0.521vw]">
          <p className="w-[10.417vw]">Product Name</p>
          <div className="flex gap-[.5vw] w-[10.417vw]">
            <p>Price</p>
            <p className="text-[#0085F9] font-[500]">‘Somoni’</p>
          </div>
          <p className="w-[10.417vw]">Amount</p>
          <p className="text-end w-[10.417vw]">Action</p>
        </div>
        <div className="">
          <div className="flex justify-between items-center border-b-2 border-[#B3B3B3] py-[1.042vw] hover:border-[#0085F9]">
            <p className="w-[10.417vw]">colla large</p>
            <p className="w-[10.417vw]">50</p>
            <div className="w-[10.417vw]">sda</div>
            <div className="flex justify-end w-[10.417vw]">
              <img src={delete_icon} alt="" />
            </div>
          </div>
          <div className="flex justify-between items-center border-b-2 border-[#B3B3B3] py-[1.042vw] hover:border-[#0085F9]">
            <p className="w-[10.417vw]">colla large</p>
            <p className="w-[10.417vw]">50</p>
            <div className="w-[10.417vw]">sda</div>
            <div className="flex justify-end w-[10.417vw]">
              <img src={delete_icon} alt="" />
            </div>
          </div>
          <div className="flex justify-between items-center border-b-2 border-[#B3B3B3] py-[1.042vw] hover:border-[#0085F9]">
            <p className="w-[10.417vw]">colla large</p>
            <p className="w-[10.417vw]">50</p>
            <div className="w-[10.417vw]">sda</div>
            <div className="flex justify-end w-[10.417vw]">
              <img src={delete_icon} alt="" />
            </div>
          </div>
          <div className="flex justify-between items-center border-b-2 border-[#B3B3B3] py-[1.042vw] hover:border-[#0085F9]">
            <p className="w-[10.417vw]">colla large</p>
            <p className="w-[10.417vw]">50</p>
            <div className="w-[10.417vw]">sda</div>
            <div className="flex justify-end w-[10.417vw]">
              <img src={delete_icon} alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-end">
        <div className="flex gap-[0.833vw] items-center">
          <img src={P1} className="cursor-pointer w-[1.406vw] h-[0.885vw]" alt="" />
          <div className="cursor-pointer flex items-center justify-center rounded-[50%] bg-[#0085F9] w-[1.406vw] h-[1.406vw] ">
            <p className="text-[#FFFFFF]">1</p>
          </div>
          <div className="group cursor-pointer flex items-center justify-center rounded-[50%] w-[1.406vw] h-[1.406vw] border-2 border-[#B3B3B3] hover:border-[#0085F9]">
            <p className="text-[#B3B3B3] group-hover:text-[#0085F9]">2</p>
          </div>
          <div className="group cursor-pointer flex items-center justify-center rounded-[50%] w-[1.406vw] h-[1.406vw] border-2 border-[#B3B3B3] hover:border-[#0085F9]">
            <p className="text-[#B3B3B3] group-hover:text-[#0085F9]">3</p>
          </div>
          <img src={P2} alt="" className="cursor-pointer w-[1.406vw] h-[0.885vw]" />
        </div>
      </div>
      <div className="bg-[#FFFFFF] rounded-[0.729vw] p-[1.563vw] flex flex-col gap-[1.302vw]">
        <div className="flex flex-col gap-[0.521vw]">
          <div className="flex justify-between border-b-2 border-[#B3B3B3] py-[0.521vw]">
            <p className="w-[10.417vw] font-[600] text-[#5F6073] text-[1.302vw]">Total</p>
            <p className="w-[10.417vw] font-[600] text-[#5F6073] text-[0.729vw]">Payment method</p>
            <p className="w-[10.417vw] font-[600] text-[#5F6073] text-[0.729vw] text-end">In debt</p>
          </div>
          <div className="flex justify-between items-center pb-[1.042vw] border-b-2 border-[#B3B3B3]">
            <p className="w-[10.417vw] text-[#0085F9] text-[1.302vw] font-[600]">23234</p>
            <form className="w-[10.417vw] flex gap-[1.042vw]">
              <label htmlFor="cash" className="flex items-center gap-[0.26vw] text-[#5F6073] cursor-pointer">
                <input
                  id="cash"
                  name="payment"
                  type="radio"
                  className="accent-[#0085F9]"
                />
                Cash
              </label>

              <label htmlFor="transfer" className="flex items-center gap-[0.26vw] text-[#5F6073] cursor-pointer">
                <input
                  id="transfer"
                  name="payment"
                  type="radio"
                  className="accent-[#0085F9]"
                />
                Transfer
              </label>
            </form>
            <div className="w-[10.417vw] flex justify-end">
              <Switch
                onChange={setChecked}
                checked={checked}
                checkedIcon={false}
                uncheckedIcon={false}
                onColor="#0085F9"                 // track color ON
                offHandleColor="#ffffff"          // knob color OFF
                onHandleColor="#ffffff"           // knob color ON
                height={28}
                width={60}

              />
            </div>
          </div>
        </div>
        <button className="h-[2.5vw] border-none bg-[#47B841] rounded-[1.042vw] text-[1.302vw] text-[#ffff] font-[500]"> Save</button>
      </div>
    </div>
  );
}
