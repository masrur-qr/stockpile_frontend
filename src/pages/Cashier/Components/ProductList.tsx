import { useState, type Dispatch, type SetStateAction } from "react";
import search_icon from "../../../../public/cashier-images/search.svg";
import styles from "../Sell.module.css";

export default function Search(
    {
        AvailableProduct,
        setShowProductListSection,
        ShowProductListSection,
        UpdateSearchData,
    }:
        {
            AvailableProduct?: any[] | undefined;
            setShowProductListSection: Dispatch<SetStateAction<boolean>>;
            ShowProductListSection: boolean;
            UpdateSearchData: (product: any) => void;
        }
) {

    const [searchTerm, setSearchTerm] = useState("");

    const filteredProducts = AvailableProduct?.filter((item) => {
        const nameMatch = item.Product?.product_name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const codeMatch = item.Product?.bar_codes?.some((code: string) =>
            code.includes(searchTerm)
        );

        return nameMatch || codeMatch;
    });


    return (
        <div onClick={() => { setShowProductListSection(false) }} className={` ${ShowProductListSection ? "flex" : "hidden"} absolute top-[0] left-[0] h-full w-full bg-[#bbbcbde0] px-[3.546vw]  items-center justify-center`}>
            <div onClick={(e) => e.stopPropagation()} className="w-full h-[34.574vw] bg-[#FFFFFF] mt-[4vw] rounded-[0.591vw] py-[0.768vw] flex flex-col gap-[1.773vw] px-[0.887vw]">
                <div className="relative flex flex-col align-top justify-end">
                    <img src={search_icon} className={`${styles.search_icon} absolute w-[1.042vw] left-[0.887vw] top-[0.414vw]`} alt="" />
                    <input
                        type="search"
                        name="search"
                        placeholder="Search or scan product code"
                        autoComplete="off"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={`${styles.product_search}  w-[27.069vw] h-[1.891vw] px-[3.042vw] py-[0.313vw] rounded-[2.604vw] border-[0.118vw] border-[#47B841] text-[0.677vw]  placeholder:font-[550]  placeholder:text-[0.677vw] outline-none `}
                    />
                </div>
                <div className="px-[0.591vw] border-[0.118vw] border-[#0085F9]  rounded-[0.591vw] h-full">
                    <div className="flex bg-[#FFFFFF] w-full  overflow-hidden text-[0.573vw] rounded-t-[0.591vw] font-[500] h-[1.418vw] items-center border-b-[.1vw] border-[#B3B3B3]">
                        <div className={` w-full flex`}>
                            <p>Product Name</p>
                        </div>
                        <div className={` flex w-full  justify-center`}>
                            <p>Price</p>
                            <p className="text-[#0085F9]">'Somoni'</p>
                        </div>
                        <div className={` w-full flex justify-center`}>
                            <p>Bar Code | Code</p>
                        </div>
                        <div className={` w-full flex justify-center`}>
                            <p>Ctegory</p>
                        </div>
                        <div className={` w-full flex justify-center`}>
                            <p>Amount</p>
                        </div>
                        <div className={` w-full flex justify-end`}>
                            <p>Action</p>
                        </div>
                    </div>

                    <div className="max-h-[27.955vw] overflow-y-auto">

                        {
                            filteredProducts?.length == 0 ?
                                <div key={1} className="font-[500] text-[#B3B3B3] text-[2vw] text-center py-[4vw]">No Content Yet</div>
                                :
                                filteredProducts?.map((item) => {
                                    return (
                                        <div key={item?.id} className="flex  border-b-[.1vw] border-[#B3B3B3] py-[0.296vw] hover:border-[#0085F9]">
                                            <div className={`w-full flex items-start `}>
                                                <p className="text-[#0085F9] font-[500] text-[0.591vw]">{item?.Product?.product_name}</p>
                                            </div>
                                            <div className={` w-full flex justify-center items-start `}>
                                                <p className="text-[#0085F9] font-[600] text-[0.591vw]">{item?.Average_Retail_price}</p>
                                            </div>
                                            <div className={` w-full gap-[0.118vw] py-[0.177vw] flex justify-center items-start `}>
                                                {
                                                    item?.Product?.bar_codes?.map((code: string, index: number) => {
                                                        return (
                                                            <div key={index} className="w-fit px-[0.296vw] py-[0.177vw] border-[.1vw] flex items-center justify-center rounded-[0.118vw] border-[#0085F9]">
                                                                <p className="text-[#0085F9] font-[500] text-[0.591vw]">{code}</p>
                                                            </div>
                                                        )
                                                    })
                                                }
                                            </div>
                                            <div className={` w-full flex-wrap gap-[0.118vw] py-[0.177vw] flex justify-center items-start`}>
                                                {
                                                    item?.Product?.category?.map((category: string, index: number) => {
                                                        return (
                                                            <div key={index} className="w-fit  px-[0.296vw] py-[0.177vw] border-[.1vw] flex items-center justify-center rounded-[0.118vw] border-[#0085F9]">
                                                                <p className="text-[#0085F9] font-[500] text-[0.591vw]">{category}</p>
                                                            </div>
                                                        )
                                                    })
                                                }
                                            </div>
                                            <div className={` w-full flex justify-center items-start`}>
                                                <p className="text-[#0085F9] font-[600] text-[0.591vw]">{item?.Total_Amount}</p>
                                            </div>
                                            <div className={` w-full flex justify-end items-start`} >
                                                <button
                                                    onClick={() => {
                                                        console.log("Hello");
                                                        
                                                        UpdateSearchData({
                                                            "amount": 1,
                                                            "product_name": item?.Product?.product_name,
                                                            "average_price": item?.Average_Retail_price,
                                                            "product_id": item?.id
                                                        })
                                                    }}
                                                    className="w-[3.723vw]  cursor-pointer font-[600] h-full text-[0.591vw] text-[#0085F9] bg-[#ffffff] rounded-[0.709vw] flex items-center border-[.1vw] border-[#0085F9] justify-center hover:text-[#ffffff] hover:bg-[#0085F9]">Add</button>
                                            </div>
                                        </div>
                                    )
                                })}
                    </div>
                </div>
            </div>
        </div>
    );
}