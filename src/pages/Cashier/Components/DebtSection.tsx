import styles from "../Sell.module.css";
import search_icon from "../../../../public/cashier-images/search.svg";
import type { Dispatch, SetStateAction } from "react";

export default function Search(
    {
        setShowDebtSection,
        Debt,
        ShowDebtSection
    }:
        {
            setShowDebtSection: Dispatch<SetStateAction<boolean>>;
            Debt: (product: any) => void;
            ShowDebtSection:boolean

        }
) {
    return (
        <div onClick={() => { setShowDebtSection(false) }} className={` ${ShowDebtSection ? "flex" : "hidden"} absolute top-[0] left-[0] h-full w-full bg-[#e2deded4]  items-center justify-center`}>
            <form onSubmit={Debt} onClick={(e) => e.stopPropagation()} className="rounded-[1.172vw] ">
                <div className="bg-[#0085F9] rounded-tl-[1.172vw] rounded-tr-[1.172vw] py-[0.781vw] flex justify-end  px-[3.125vw] z-[-1]">
                    <button type="submit" className="rounded-[0.938vw] border-[#47B841] text-[#47B841] bg-[#ffffff] text-[1.094vw] border-[.1vw] w-fit h-fit font-[500] px-[1.953vw] py-[0.781vw] hover:bg-[#47B841] hover:text-[#ffffff]">Create Debt</button>
                </div>
                <div className=" flex flex-col gap-[0.781vw] py-[1.563vw] px-[3.125vw] bg-[#ffffff] rounded-bl-[1.172vw] rounded-br-[1.172vw]">
                    <div className="flex gap-[1.563vw]">
                        <div className="flex flex-col w-[33.828vw] gap-[0.781vw]">
                            <label htmlFor="c_name" className="text-[0.938vw] text-[#5F6073] font-[500]">Customer name *</label>
                            <input id="c_name" name="name_of" autoComplete="off" required={true} className="border-[.2vw] text-[0.887vw] text-[#5F6073] font-[400] rounded-[0.391vw] border-[#0085F9]  py-[0.781vw] px-[1.563vw] outline-none" type="text" />
                        </div>
                        <div className="flex flex-col w-[33.828vw] gap-[0.781vw]">
                            <label htmlFor="c_name" className="text-[0.938vw] text-[#5F6073] font-[500]">Phone</label>
                            <input id="c_name" autoComplete="off" name="phone" required={true} className="border-[.2vw] text-[0.887vw] text-[#5F6073] font-[400] rounded-[0.391vw] border-[#0085F9]  py-[0.781vw] px-[1.563vw] outline-none" type="text" />
                        </div>
                    </div>
                    <div className="w-full">
                        <div className="flex flex-col  gap-[0.781vw]">
                            <label htmlFor="c_name" className="text-[0.938vw] text-[#5F6073] font-[500]">Comment *</label>
                            <textarea id="c_name" name="comment" required={true} className="border-[.2vw] text-[0.887vw] text-[#5F6073] font-[400] h-[8.516vw] rounded-[0.391vw] border-[#0085F9]  py-[0.781vw] px-[1.563vw] outline-none" />
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
