import type { IDebts } from "../../types/index";
import total_icon from "../../../public/cashier-images/totalicon.svg";
import payedicon_icon from "../../../public/cashier-images/payedicon.svg";
import return_icon from "../../../public/cashier-images/returnicon.svg";
import remaining_icon from "../../../public/cashier-images/remainingicon.svg";
import PaymentSection from './Components/PaymentSection'
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useNavigate } from "react-router";
import useDebtsPayback from "../../hooks/useDebtPayback";
import Modal from "./Components/Modal";
import DebtReturnSection from "./Components/DebtReturnSection";
import { useMutation } from "@tanstack/react-query";
import type { IDebtsPayback } from "../../types/index";
import { debtService } from "../../services/debt.service";
import useDebtsLog from "../../hooks/useDebtLogs";
import useDebtsReturnLog from "../../hooks/useDebtReturnLog";


export default function SingleDebt(
    {
        CurrentItem,
        setOpenSingle
    }:
        {
            CurrentItem?: IDebts;
            setOpenSingle: Dispatch<SetStateAction<boolean>>
        }
) {
    const [Payed, setPayed] = useState(true)
    const [ShowPaymentSection, setShowPaymentSection] = useState(false)
    const [ShowReturnDebtSection, setShowReturnDebtSection] = useState(false)
    const [Payment_method, setPayment_method] = useState("")
    interface ModelProps {
        id: number;
        type: string;
        text: string;
        visible: boolean
    }
    const [ShowModel, setShowModel] = useState<ModelProps[]>([]);

    const navigate = useNavigate();

    // ? Create modal appending it data into list
    const createModal = (type: string, text: string) => {
        const id = Date.now(); // unique ID

        setShowModel(prev => [
            ...prev,
            { id, type, text, visible: true }
        ]);

    };

    const {
        mutate: handleRegisterPayback,
    } = useMutation({
        mutationFn: (newDebt: Omit<IDebtsPayback, "">) => debtService.debtPayback(newDebt),
        onSuccess: (response) => {
            createModal("Success", "Debt Registered");
            setShowPaymentSection(false)

        },
        onError: (error: any) => {
            console.log("API error:", error.response?.data);
            createModal("error", `Error: ${error.response?.data}`);
        },

    });

    const Payback = async (e: React.FormEvent<HTMLFormElement>) => {
        console.log("payback");
        e.preventDefault();
        const { amount } = e.currentTarget;
        console.log(amount.value);

        const newPayback = {
            debt_id: CurrentItem?.id,
            amount: Number(amount.value),
            payback_method: Payment_method,
        }
        handleRegisterPayback(newPayback);
    }

    const { data: LogDataReturn, refetch: DebtReturnRefetch } = useDebtsReturnLog(false, CurrentItem?.id)
    console.log("LogDataReturn", LogDataReturn);
    const { data, } = useDebtsPayback(true, CurrentItem?.phone)
    console.log(data?.Debt?.customer_name);
    const { data: LogData, refetch: DebtPaybackRefetch } = useDebtsLog(true, CurrentItem?.id)
    console.log(LogData);



    return (

        <div className="flex  flex-col h-full gap-[1vw]">
            {
                ShowModel.map((item, index) => {
                    return (
                        <Modal Text={item.text} key={index} Type={item.type} Id={item.id} setShowModel={setShowModel} />
                    )
                })
            }
            <div className="flex items-center gap-[1.773vw] text-[1.3vw] ">
                <p onClick={() => { setOpenSingle(false) }} className="text-[#0085F9] font-[700] cursor-pointer">Debts</p>
                <div className="w-[0.473vw] h-[0.473vw] rounded-[50%] bg-[#0085F9]"></div>
                <p onClick={() => {
                    setShowReturnDebtSection(false)
                }} className="text-[#0085F9] font-[700] cursor-pointer">{CurrentItem?.customer_name}</p>
                {
                    ShowReturnDebtSection ?
                        <div className="flex items-center gap-[1.773vw] text-[1.3vw]">
                            <div className="w-[0.473vw] h-[0.473vw] rounded-[50%] bg-[#0085F9]"></div>
                            <p className="text-[#0085F9] font-[700] cursor-pointer">Debt Section</p>
                        </div>
                        :
                        ""
                }
            </div>

            {
                ShowReturnDebtSection ?
                    <DebtReturnSection CurrentItem={CurrentItem} />
                    :
                    <div className="flex flex-col gap-[.5vw]">
                        <div className="flex gap-[1.773vw]">
                            <div className="bg-[#FFFFFF] rounded-[1.182vw] p-[1.182vw] w-full flex justify-center items-center gap-[1.182vw]">
                                <div className="w-[3.546vw]">
                                    <img src={total_icon} className="w-[3.546vw]" alt="" />
                                </div>
                                <div className="flex flex-col items-center justify-center gap-[1.182vw]">
                                    <p className="text-[1.064vw] text-[#5F6073] font-[600]">Общая сумма к оплате </p>
                                    <p className="text-[1.064vw] text-[#0085F9] font-[700]">{data?.Cart}TJS</p>
                                </div>
                            </div>
                            <div className="bg-[#FFFFFF] rounded-[1.182vw] p-[1.182vw] w-full flex justify-center items-center gap-[1.182vw]">
                                <div className="w-[3.546vw]">
                                    <img src={payedicon_icon} className="w-[3.546vw]" alt="" />
                                </div>
                                <div className="flex flex-col items-center justify-center gap-[1.182vw]">
                                    <p className="text-[1.064vw] text-[#5F6073] font-[600]">Оплаченная сумма </p>
                                    <p className="text-[1.064vw] text-[#0085F9] font-[700]">{data?.Payback_log} TJS</p>
                                </div>
                            </div>
                            <div className="bg-[#FFFFFF] rounded-[1.182vw] p-[1.182vw] w-full flex justify-center items-center gap-[1.182vw]">
                                <div className="w-[3.546vw]">
                                    <img src={return_icon} className="w-[3.546vw]" alt="" />
                                </div>
                                <div className="flex flex-col items-center justify-center gap-[1.182vw]">
                                    <p className="text-[1.064vw] text-[#5F6073] font-[600]">Возврат </p>
                                    <p className="text-[1.064vw] text-[#0085F9] font-[700]">{data?.Return} TJS</p>
                                </div>
                            </div>
                            <div className="bg-[#FFFFFF] rounded-[1.182vw] p-[1.182vw] w-full flex justify-center items-center gap-[1.182vw]">
                                <div className="w-[3.546vw]">
                                    <img src={remaining_icon} className="w-[3.546vw]" alt="" />
                                </div>
                                <div className="flex flex-col items-center justify-center gap-[1.182vw]">
                                    <p className="text-[1.064vw] text-[#5F6073] font-[600]">Остаток </p>
                                    <p className="text-[1.064vw] text-[#0085F9] font-[700]">{data?.Remaining ?? 0   < 0 ? 0 : data?.Remaining} TJS</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-[1.182vw]">
                            <div onClick={() => {
                                setPayed(true)
                                DebtPaybackRefetch()
                            }} className={`w-fit px-[2.364vw] py-[1.182vw] hover:border-b-[.1vw] border-[#0085F9] cursor-pointer ${Payed ? "border-b-[.12vw] border-[#0085F9]" : ""}`}>
                                <p className="text-[0.827vw] font-[600] text-[#0085F9] ">Payed</p>
                            </div>
                            <div onClick={() => {
                                setPayed(false)
                                DebtReturnRefetch()
                            }} className={`w-fit  px-[2.364vw] py-[1.182vw] hover:border-b-[.1vw] border-[#0085F9] cursor-pointer ${!Payed ? "border-b-[.12vw] border-[#0085F9]" : ""}`}>
                                <p className="text-[0.827vw] font-[600] text-[#0085F9] ">Returned</p>
                            </div>
                        </div>

                        <PaymentSection ShowPaymentSection={ShowPaymentSection} setShowPaymentSection={setShowPaymentSection} Payback={Payback} Payment_method={Payment_method} setPayment_method={setPayment_method} />
                        < div className="w-full h-fit  justify-between  gap-[1vw]   bg-[#FFFFFF] flex flex-col  rounded-[0.827vw] py-[0.887vw] px-[1.182vw] ">
                            {
                                Payed ?
                                    <div className=" h-fit  border-[.1vw] border-[#309CFB] flex flex-col gap-[0.591vw] px-[1.182vw] py-[0.591vw] rounded-[0.591vw]">
                                        <div className="flex h-fit items-center font-[600] text-[#5F6073] text-[0.827vw]">
                                            <div className="w-full h-fit">
                                                <p>Payment method</p>
                                            </div>
                                            <div className="w-full flex justify-center h-fit">
                                                <p>Date</p>
                                            </div>
                                            <div className="w-full flex justify-end h-fit">
                                                <p>Amount</p>
                                            </div>
                                        </div>
                                        <div className="max-h-[13.002vw] overflow-y-auto pr-[.2vw]">
                                            {
                                                LogData?.length != 0 ?
                                                    LogData?.map((item) => {
                                                        return (
                                                            <div className="group flex py-[0.296vw] font-[500] text-[#5F6073] text-[0.827vw]  cursor-pointer">
                                                                <div className="w-full h-fill group-hover:text-[#0085F9]">
                                                                    <p>{item.payback_method}</p>
                                                                </div>
                                                                <div className="w-full flex justify-center h-fill group-hover:text-[#0085F9]">
                                                                    <p>{item.date.split("T")[0]}</p>
                                                                </div>
                                                                <div className="w-full flex justify-end h-fill text-[#0085F9] font-[600] group-hover:text-[#0085F9]">
                                                                    <p>{item.amount} TJS</p>
                                                                </div>
                                                            </div>
                                                        )
                                                    })
                                                    :
                                                    <div key={1} className="font-[500] text-[#B3B3B3] text-[2vw] text-center py-[4vw]">No Content Yet</div>
                                            }
                                        </div>
                                    </div>
                                    :
                                    <div className=" h-fit  border-[.1vw] border-[#309CFB] flex flex-col gap-[0.591vw] px-[1.182vw] py-[0.591vw] rounded-[0.591vw]">
                                        <div className="flex h-fit items-center  py-[0.296vw]  font-[600] text-[#5F6073] text-[0.827vw]">
                                            <div className="w-full h-fit">
                                                <p>Cashier</p>
                                            </div>
                                            <div className="w-full flex justify-center h-fit">
                                                <p>Payment method</p>
                                            </div>
                                            <div className="w-full flex justify-center h-fit">
                                                <p>Date</p>
                                            </div>
                                            <div className="w-full flex justify-center h-fit">
                                                <p>Sum Amount</p>
                                            </div>
                                            <div className="w-full flex justify-center h-fit">
                                                <p>State</p>
                                            </div>
                                            <div className="w-full flex justify-end h-fit">
                                                <p>Products</p>
                                            </div>
                                        </div>
                                        <div className="max-h-[12.002vw] overflow-y-auto pr-[.2vw]">

                                            {
                                                LogDataReturn?.length != 0 ?
                                                    LogDataReturn?.map((item) => {
                                                        return (
                                                            <div className="group flex py-[0.296vw] border-b-[0.05vw] border-[#5F6073] font-[500] text-[#5F6073] text-[0.827vw]  cursor-pointer">
                                                                <div className="w-full h-fill group-hover:text-[#0085F9]">
                                                                    <p>{item.cashier_id}</p>
                                                                </div>
                                                                <div className="w-full flex justify-center h-fill group-hover:text-[#0085F9]">
                                                                    <p>{item.payment_method}</p>
                                                                </div>
                                                                <div className="w-full flex justify-center   h-fill group-hover:text-[#0085F9]">
                                                                    <p>{item.date.split("T")[0]}</p>
                                                                </div>
                                                                <div className="w-full flex justify-center text-[#0085F9] font-[600] h-fill group-hover:text-[#0085F9]">
                                                                    <p>
                                                                        {item.products
                                                                            .reduce((sum, p) => sum + p.amount * p.average_price, 0)
                                                                            .toLocaleString()}{" "}
                                                                        TJS
                                                                    </p>
                                                                </div>
                                                                <div className={`w-full flex justify-center  ${item.state !== "loss" ? "text-[#47B841]" : "text-[#D43E20]"} font-[600] h-fill group-hover:text-[#0085F9]`}>
                                                                    <p>{item.state}</p>
                                                                </div>
                                                                <div className="w-full flex-wrap gap-[.5vw] flex justify-end h-fill text-[#0085F9]  group-hover:text-[#0085F9]">
                                                                    {
                                                                        item.products.map((element) =>
                                                                            Array.from({ length: element.amount }).map((itteration) => {
                                                                                return (
                                                                                    <p className="w-fit rounded-[0.296vw] py-[0.296vw] px-[0.591vw] border-[.1vw] border-[#0085F9]">{element.product_name}</p>

                                                                                )
                                                                            })
                                                                        )
                                                                    }
                                                                </div>
                                                            </div>
                                                        )
                                                    })
                                                    :
                                                    <div key={1} className="font-[500] text-[#B3B3B3] text-[2vw] text-center py-[4vw]">No Content Yet</div>
                                            }
                                        </div>
                                    </div>
                            }

                            <button onClick={() => {
                                if (Payed) {
                                    setShowPaymentSection(true)
                                    setShowReturnDebtSection(false)
                                } else if (!Payed) {
                                    setShowPaymentSection(false)
                                    setShowReturnDebtSection(true)
                                }

                            }} className="border-none bg-[#47B841] text-[0.827vw] px-[1.182vw] py-[0.887vw] font-[600] rounded-[0.709vw] text-[white] w-fit">{Payed ? "Add Payment" : "Return Debt"}</button>
                        </div>
                    </div>
            }
        </div >

    );
}
