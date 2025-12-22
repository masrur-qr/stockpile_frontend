import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useNavigate } from "react-router";
import styles from "./../Sell.module.css";
import Toggle from "./Toggle";
import Decrementor from "./Decrementor";
import type { IDebts, product, IReturn } from "../../../types/index";
import useDebtProducts from "../../../hooks/useDebtProducts";
import { useMutation } from "@tanstack/react-query";
import { cartService } from "../../../services/cart.service";


export default function DebtReturnSection(
    {
        CurrentItem
    }:
        {
            CurrentItem?: IDebts;
        }
) {
    const navigate = useNavigate();
    const [InDebt, setInDebt] = useState(false)
    const [Payment_method, setPayment_method] = useState<string>("");
    const [TotalPrice, setTotalPrice] = useState(0)
    const [SelectedItems, setSelectedItems] = useState<any>({})
    const [SearchData, setSearchData] = useState<product[]>([])
    const [SendData, setSendData] = useState<product[]>([])
    const [Saleable, setSaleable] = useState(false)

    interface ModelProps {
        id: number;
        type: string;
        text: string;
        visible: boolean
    }
    const [ShowModel, setShowModel] = useState<ModelProps[]>([]);

    const createModal = (type: string, text: string) => {
        const id = Date.now(); // unique ID

        setShowModel(prev => [
            ...prev,
            { id, type, text, visible: true }
        ]);

    };

    const {
        mutate: handleCreateCart,
    } = useMutation({
        mutationFn: (newReturn: Omit<IReturn, "debt_id">) => cartService.createReturn(newReturn),
        onSuccess: (response) => {
            setTimeout(() => {
                createModal("Success", "Return Registered");

            }, 1500);
            setSearchData([])
            setPayment_method("")
            setSaleable(false)
        },
        onError: (error) => {
            createModal("error", `Error: ${error.message}`);
        }
    });


    // ? Increments the total price
    useEffect(() => {
        if (SearchData.length == 0) {
            setTotalPrice(0)
        }
        SearchData.map((item) => {
            setTotalPrice(prev => (item?.average_price * item?.amount))
        })
    }, [SearchData]);


    const SortProduct = () => {
        if (!LogDataProduct) return []

        const result: product[] = []

        SearchData.forEach(Item => {
            const original = LogDataProduct.products.find(p => p.product_id === Item.product_id)
            if (!original) return

            if (SelectedItems[Item.product_id]) {
                result.push(original)
            } else {
                result.push({
                    ...Item,
                    amount: original.amount - Item.amount
                })
            }
        })

        return result
    }
    const Save = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const products = SortProduct()
        setSendData(products)
        const newCart = {
            products: products,
            payment_method: Payment_method,
            state: Saleable ? "salable" : "loss",
            debt_id: CurrentItem?.id
        }
        handleCreateCart(newCart);

        e.currentTarget.reset();
    }

    const { data: LogDataProduct, refetch: DebtReturnRefetch } = useDebtProducts(true, CurrentItem?.id)

    useEffect(() => {
        if (LogDataProduct?.products) {
            setSearchData(LogDataProduct.products);
        }


    }, [LogDataProduct]);

    console.log('=============SendData=======================');
    console.log(SendData);
    console.log('====================================');


    return (
        <div className="w-full flex flex-col  gap-[1.182vw]">
            <div className="w-full bg-[#FFFFFF] p-[1.773vw] rounded-[0.827vw]">
                <div className="flex w-full text-[0.768vw] justify-between font-[600] text-[#5F6073]  border-b-[0.118vw] border-[#B3B3B3] py-[0.296vw]">
                    <p className="w-[10.417vw]">Product Name</p>
                    <div className="flex gap-[.5vw] w-[10.417vw] items-center justify-center">
                        <p>Price</p>
                        <p className="text-[#0085F9] font-[500]">‘Somoni’</p>
                    </div>
                    <p className="w-[10.417vw] text-end">Amount</p>
                </div>
                <div className="max-h-[13.061vw] cursor-pointer overflow-y-auto  scrollbar-gutter-stable">
                    {
                        LogDataProduct?.products?.map((item) => {
                            return (
                                <div onClick={() => {
                                    setSelectedItems((prev: any) => ({
                                        ...prev,
                                        [item.product_id]: !prev?.[item.product_id],
                                    }));

                                }} key={item.product_id} className={`flex ${SelectedItems?.[item.product_id] ? "bg-[#0085f92f] border-[#0085F9]" : "border-[#B3B3B3]"}  text-[0.709vw] justify-between items-center  border-b-[0.118vw]  py-[0.591vw] hover:border-[#0085F9]`}>
                                    <div className="w-[10.417vw] h-[1.418vw] flex items-center">
                                        <p className="">{item?.product_name}</p>
                                    </div>
                                    <div className="w-[10.417vw] h-[1.418vw] flex items-center">
                                        <p className="w-[10.417vw] text-center">{item?.average_price}</p>
                                    </div>
                                    <div onClick={(e) => e.stopPropagation()} className="w-[10.417vw] h-[1.418vw] flex  justify-end">
                                        <Decrementor SearchData={SearchData} setSearchData={setSearchData} pr_id={item?.product_id} />
                                    </div>
                                </div>
                            )
                        })
                    }

                </div>
            </div>
            <form onSubmit={(e) => {
                Save(e);
                e.currentTarget.reset();

            }} className={`${styles.hide} bg-[#FFFFFF] rounded-[0.729vw] p-[1.182vw] flex flex-col gap-[1.182vw]`}>
                <div className="flex flex-col">
                    <div className="flex justify-between   border-b-[0.118vw] border-[#B3B3B3] py-[0.591vw]">
                        <p className="w-[10.417vw] h-[24px] font-[600] text-[#5F6073] text-[1.182vw]">Total</p>
                        <p className="w-[10.417vw] h-[24px] font-[600] text-[#5F6073] text-[0.768vw] ">Payment method</p>
                        <p className="w-[10.417vw] h-[24px] font-[600] text-[#5F6073] text-[0.768vw]  text-end">Saleable</p>
                    </div>
                    <div className="flex justify-between items-center py-[0.591vw]  border-b-[0.118vw] border-[#B3B3B3]">
                        <p className="w-[10.417vw] h-[1.418vw] text-[#0085F9] text-[1.182vw] font-[600]">{TotalPrice}</p>
                        <div className="w-[10.417vw] h-[1.418vw] flex gap-[1.042vw]">
                            <label htmlFor="cash" className="flex text-[0.709vw] items-center gap-[0.26vw] text-[#5F6073] cursor-pointer">
                                <input
                                    id="cash"
                                    name="payment"
                                    type="radio"
                                    className="accent-[#0085F9]"
                                    checked={Payment_method === "Cash"}
                                    value={"Cash"}
                                    onChange={(e) => setPayment_method(e.target.value)}
                                    required={true}
                                />
                                Cash
                            </label>

                            <label htmlFor="transfer" className="flex items-center text-[0.709vw] gap-[0.26vw] text-[#5F6073] cursor-pointer">
                                <input
                                    id="transfer"
                                    name="payment"
                                    type="radio"
                                    required={true}
                                    value={"Transfer"}
                                    className="accent-[#0085F9]"
                                    checked={Payment_method === "Transfer"}
                                    onChange={(e) => setPayment_method(e.target.value)}
                                />
                                Transfer
                            </label>
                        </div>
                        <div className="w-[10.417vw]  h-[1.418vw] flex justify-end" >
                            <Toggle tuggleid={2} setIndebt={setInDebt} Indebt={InDebt} />
                        </div>
                    </div>
                </div>
                <button type="submit" className="h-[2.837vw] cursor-pointer border-none bg-[#47B841] rounded-[0.296vw] text-[1.182vw] text-[#ffff] font-[500]"> Save</button>
            </form>
        </div>
    );
}
