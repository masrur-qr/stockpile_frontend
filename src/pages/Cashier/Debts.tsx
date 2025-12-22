import { useState } from "react";
import useDebts from "../../hooks/useDebt";
import SingleDebt from "./SingleDebt";
import type { IDebts } from "../../types/index";

export default function Debts() {
  const { data } = useDebts(true)
  console.log(data);

  const [OpenSingle, setOpenSingle] = useState(false)
  const [CurrentCart, setCurrentCart] = useState<IDebts>()

  return (
    <div className="w-full h-full">
      {
        OpenSingle ?
          <SingleDebt CurrentItem={CurrentCart} setOpenSingle={setOpenSingle}/>
          :
          < div className="w-full h-full bg-[#FFFFFF] flex flex-col rounded-[0.827vw]  p-[1.773vw] ">
            <div className="flex items-center border-b-[.1vw] border-[#B5BDC3] font-[600] text-[#5F6073] text-[0.827vw]">
              <div className="w-full py-[0.946vw]">
                <p>Customer Name</p>
              </div>
              <div className="w-full flex justify-center py-[0.946vw]">
                <p>Phone</p>
              </div>
              <div className="w-full flex justify-end py-[0.946vw]">
                <p>Comment</p>
              </div>
            </div>
            <div className="flex flex-col max-h-[43.262vw] overflow-y-auto">
              {
                data?.map((item) => {
                  return (
                    <div key={item?.id} onClick={() => { 
                    setOpenSingle(true)
                    setCurrentCart(item)}} 
                    className="group flex font-[500] text-[#5F6073] text-[0.827vw] border-b-[.1vw] border-[#B5BDC3] hover:border-[#0085F9] cursor-pointer">
                      <div className="w-full py-[0.946vw] group-hover:text-[#0085F9]">
                        <p>{item?.customer_name}</p>
                      </div>
                      <div className="w-full flex justify-center py-[0.946vw] group-hover:text-[#0085F9]">
                        <p>{item?.phone}</p>
                      </div>
                      <div className="w-full flex justify-end py-[0.946vw] group-hover:text-[#0085F9]">
                        <p>{item?.comment}</p>
                      </div>
                    </div>
                  )
                })
              }
            </div>
          </div>
      }
    </div >

  );
}
