import type { Dispatch, SetStateAction } from "react";

export default function Paymentsection(
    {
        setShowPaymentSection,
        ShowPaymentSection,
        Payback,
        Payment_method,
        setPayment_method
    }:
        {
            setShowPaymentSection: Dispatch<SetStateAction<boolean>>,
            ShowPaymentSection: boolean,
            Payback: (product: any) => void,
            Payment_method: string;
            setPayment_method: Dispatch<SetStateAction<string>>,
        }
) {
    return (
        <div onClick={() => { setShowPaymentSection(false) }} className={` ${ShowPaymentSection ? "flex" : "hidden"} absolute top-[0] left-[0] h-full w-full bg-[#e2deded4]  items-center justify-center`}>
            <form onSubmit={Payback} onClick={(e) => e.stopPropagation()} className="rounded-[1.172vw] w-[57.033vw] ">
                <div className="bg-[#0085F9] rounded-tl-[1.172vw] rounded-tr-[1.172vw] py-[0.781vw] flex justify-between items-center  px-[3.125vw] z-[-1]">
                    <p className="text-[0.827vw] text-[white]">Debt Payback</p>
                    <button type="submit" className="rounded-[0.938vw] border-[#47B841] text-[#47B841] bg-[#ffffff] text-[1.094vw] border-[.1vw] w-fit h-fit font-[500] px-[3.546vw] py-[0.591vw] hover:bg-[#47B841] hover:text-[#ffffff]">Save</button>
                </div>
                <div className=" flex flex-col gap-[0.781vw] py-[1.563vw] px-[3.125vw] bg-[#ffffff] rounded-bl-[1.172vw] rounded-br-[1.172vw]">
                    <div className="flex gap-[2vw]">
                        <div className="flex flex-col w-full gap-[0.781vw]">
                            <label htmlFor="c_amount" className="text-[0.938vw] text-[#5F6073] font-[500]">Amount *</label>
                            <input id="c_amount" name="amount" autoComplete="off" required={true} className="border-[.2vw] text-[0.887vw] text-[#5F6073] font-[400] rounded-[0.391vw] border-[#0085F9]  py-[0.781vw] px-[1.563vw] outline-none" type="number" />
                        </div>
                        <div className="flex flex-col w-full justify-center items-start   ">
                            <label htmlFor="c_name" className="text-[0.938vw] text-[#5F6073] font-[500] text-start">Payback method *</label>
                            <div className="w-full h-full gap-[1.182vw] flex items-center justify-start">
                                <label htmlFor="cash" className={`flex text-[0.827vw] items-center gap-[0.26vw] text-[#5F6073] cursor-pointer ${Payment_method === "Cash"? "text-[#0085F9]":"text-[#5F6073]"}`}>
                                    <input
                                        id="cash"
                                        name="payment"
                                        type="radio"
                                        className="accent-[#0085F9] w-[0.946vw]"
                                        value={"Cash"}
                                        checked={Payment_method === "Cash"}
                                        onChange={(e) => setPayment_method(e.target.value)}
                                        required={true}
                                    />
                                    Cash
                                </label>

                                <label htmlFor="transfer" className={`flex items-center text-[0.827vw] gap-[0.26vw]  cursor-pointer ${Payment_method === "Transfer"? "text-[#0085F9]":"text-[#5F6073]"}`}>
                                    <input
                                        id="transfer"
                                        name="payment"
                                        type="radio"
                                        required={true}
                                        value={"Transfer"}
                                        className="accent-[#0085F9] w-[0.946vw]"
                                        checked={Payment_method === "Transfer"}
                                        onChange={(e) => setPayment_method(e.target.value)}
                                    />
                                    Transfer
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
