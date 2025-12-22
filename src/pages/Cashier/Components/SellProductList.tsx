import styles from "../Sell.module.css";
// import search_icon from "../../../../public/cashier-images/search.svg";
import Decrementor from "../Components/Decrementor";
import delete_icon from "../../../../public/cashier-images/deleteicon.svg";
import Toggle from "../Components/Toggle";
import type { Dispatch, SetStateAction } from "react";


export default function Search(
    {
        SearchData,
        setSearchData,

    }:
        {
            SearchData: any[],
            setSearchData: Dispatch<SetStateAction<any[]>>;
        }
) {
    return (
        <div className="bg-[#FFFFFF] w-full h-[18.144vw] rounded-[0.729vw] p-[1.773vw]">
            <div className="flex w-full text-[0.768vw] justify-between font-[600] text-[#5F6073]  border-b-[0.118vw] border-[#B3B3B3] py-[0.296vw]">
                <p className="w-[10.417vw]">Product Name</p>
                <div className="flex gap-[.5vw] w-[10.417vw]">
                    <p>Price</p>
                    <p className="text-[#0085F9] font-[500]">‘Somoni’</p>
                </div>
                <p className="w-[10.417vw]">Amount</p>
                <p className="text-end w-[10.417vw]">Action</p>
            </div>
            <div className="max-h-[13.061vw] overflow-y-auto pr-[0.591vw] scrollbar-gutter-stable">
                {
                    SearchData.length > 0 ?
                        SearchData.map((item, index) => {
                            return (
                                <div key={item?.product_id} className="flex text-[0.709vw] justify-between items-center  border-b-[0.118vw] border-[#B3B3B3] py-[0.591vw] hover:border-[#0085F9]">
                                    <div className="w-[10.417vw] h-[1.418vw] flex items-center">
                                        <p className="">{item?.product_name}</p>
                                    </div>
                                    <div className="w-[10.417vw] h-[1.418vw] flex items-center">
                                        <p className="w-[10.417vw]">{item?.average_price}</p>
                                    </div>
                                    <div className="w-[10.417vw] h-[1.418vw]">
                                        <Decrementor SearchData={SearchData} setSearchData={setSearchData} pr_id={item?.product_id} />
                                    </div>
                                    <div onClick={() => {
                                        setSearchData(prev => prev.filter(item => item.id === item?.product_id));
                                    }} className="flex cursor-pointer justify-end w-[9.417vw] h-[1.418vw]">
                                        <img src={delete_icon} alt="" />
                                    </div>
                                </div>
                            )
                        })
                        :
                        <div key={1} className="font-[500] text-[#B3B3B3] text-[2vw] text-center py-[4vw]">No Content Yet</div>
                }
            </div>
        </div>
    );
}
