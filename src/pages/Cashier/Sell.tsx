// Icons
import search_icon from "../../../public/cashier-images/search.svg";
import search_submit_icon from "../../../public/cashier-images/searchsubmit.svg";
import delete_icon from "../../../public/cashier-images/deleteicon.svg";
import styles from "./Sell.module.css";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

import Decrementor from "./Components/Decrementor";
import Toggle from "./Components/Toggle";
import Modal from "./Components/Modal";
import { cartService } from "../../services/cart.service";
import type { ICart, IDebt } from "../../types/index";
import { useMutation } from "@tanstack/react-query";
import useAvailableProducts from "../../hooks/useCart";




export default function Sell() {
  const [OpenSearch, setOpenSearch] = useState(false)
  const [InDebt, setInDebt] = useState(false)
  const [DebtId, setDebtId] = useState("")
  const [Payment_method, setPayment_method] = useState<string>("");
  const [ShowDebtSection, setShowDebtSection] = useState(false)
  const [ShowProductListSection, setShowProductListSection] = useState(false)
  const [TotalPrice, setTotalPrice] = useState(0)
  interface ModelProps {
    id: number;
    type: string;
    text: string;
    visible: boolean
  }
  const [ShowModel, setShowModel] = useState<ModelProps[]>([]);
  const [SearchData, setSearchData] = useState<any[]>([])
  const [AvailableProduct, setAvailableProduct] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("");

  const { refetch } = useAvailableProducts(false);

  const {
    mutate: handleCreateCart,
    data: CartData,
    isPending: isCreateCartPending,
    isError: isCreateCartError,
    isSuccess: isCreateCartSuccess,
  } = useMutation({
    mutationFn: (newCart: Omit<ICart, "debt_id">) => cartService.createCart(newCart),
    onSuccess: (response) => {
      setTimeout(() => {
        createModal("Success", "Sell Registered");
      }, 1500);
      setSearchData([])
      setPayment_method("")
    },
    onError: (error) => {
      createModal("error", `Error: ${error.message}`);
    }
  });


  const {
    mutate: handleCreateDebt,
    data: DebtData,
    isPending: isCreateDebtPending,
    isError: isCreateDebtError,
    isSuccess: isCreateDebtSuccess,

  } = useMutation({
    mutationFn: (newDebt: Omit<IDebt, "phone">) => cartService.createDebt(newDebt),
    onSuccess: (response) => {
      setShowDebtSection(false)
      const newCart = {
        debt_id: response.data,
        products: SearchData,
        payment_method: Payment_method,
      }
      handleCreateCart(newCart);

      createModal("Success", "Debt Registered");
      setSearchData([])
      setPayment_method("")
      setInDebt(false)

    },
    onError: (error: any) => {
      console.log("API error:", error.response?.data);
      createModal("error", `Error: ${error.response?.data}`);
    },

  });

  // ? Search function
  const filteredProducts = AvailableProduct.filter((item) => {
    const nameMatch = item.Product?.product_name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const codeMatch = item.Product?.bar_codes?.some((code: string) =>
      code.includes(searchTerm)
    );

    return nameMatch || codeMatch;
  });


  // ? Create modal appending it data into list
  const createModal = (type: string, text: string) => {
    const id = Date.now(); // unique ID

    setShowModel(prev => [
      ...prev,
      { id, type, text, visible: true }
    ]);

  };
  // ? Increments the total price
  useEffect(() => {
    if (SearchData.length == 0) {
      setTotalPrice(0)
    }
    SearchData.map((item) => {
      setTotalPrice(prev => (item?.average_price * item?.amount))
    })
  }, [SearchData]);

  const Save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setShowDebtSection(false)
    const newCart = {
      products: SearchData,
      payment_method: Payment_method,
    }
    handleCreateCart(newCart);

    e.currentTarget.reset();
  }

  const Debt = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { name_of, phone, comment } = e.currentTarget;

    const newDebt = {
      customer_name: name_of.value,
      phone: phone.value,
      comment: comment.value,
    }
    handleCreateDebt(newDebt);
    e.currentTarget.reset();
  }

  const UpdateSearchData = (product: any) => {
    setSearchData(prev => {
      // Check if product already exists
      const existingIndex = prev.findIndex(item => item.product_id === product.product_id);

      if (existingIndex !== -1) {
        // If exists, increment the amount
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          amount: updated[existingIndex].amount + 1
        };
        return updated;
      } else {
        // If not exists, add new product
        return [...prev, {
          amount: 1,
          average_price: product.average_price,
          product_id: product.product_id,
          product_name: product.product_name
        }];
      }

    });
  }
  const SearchResult = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { search } = e.currentTarget;

    // console.log(search.value);
    if (search.value == "") {
      createModal("error", "Search cannot be empty");
      return
    }

    const requestOptions: RequestInit = {
      method: "GET",
      redirect: "follow",
      credentials: "include"
    };

    fetch(`${import.meta.env.VITE_API_URL}/get/product/price?identety_code=${search.value}&type=bar_codes`, requestOptions)
      .then(async (res) => {
        const text = await res.text(); // <-- always read body
        if (!res.ok) {
          const data: any[] = JSON.parse(text);
          createModal("error", data[0]);
          console.log("Error body:",);
        }
        return text;
      })
      .then((result) => {
        const product = JSON.parse(result);

        if (product.length == 1) return;
        UpdateSearchData(product)
        if (SearchData.length > 1) {
          setOpenSearch(prev => !prev)
        }
      })
      .catch((error) => console.log(error)
      );

  };

  console.log("Data fetched:", SearchData);


  return (
    <div className="flex flex-col justify-between h-full w-full gap-[1.537vw]">

      {
        ShowModel.map((item, index) => {
          return (
            <Modal Text={item.text} key={index} Type={item.type} Id={item.id} setShowModel={setShowModel} />
          )
        })
      }

      <form onSubmit={SearchResult} className="w-full flex justify-center items-center gap-[1.042vw]">
        <div className="relative ">
          <div className="relative flex flex-col align-top justify-end">
            <img src={search_icon} className={`${styles.search_icon} absolute w-[1.042vw] left-[0.887vw] top-[0.414vw]`} alt="" />
            <input
              type="search"
              name="search"
              placeholder="Search or scan product code"
              autoComplete="off"
              className={`${styles.product_search} outline-none  w-[27.069vw] h-[1.891vw] px-[3.042vw] py-[0.313vw] rounded-[2.604vw] border-[0.118vw] text-[0.677vw] border-[#B3B3B3] placeholder:font-[550]  placeholder:text-[0.677vw] `}
            />
          </div>
        </div>
        <div onClick={async () => {
          setShowProductListSection(true)
          const AvailableProductData = await refetch();
          setAvailableProduct(AvailableProductData.data ?? ["s"])
        }} className="flex cursor-pointer items-center justify-between gap-[0.591vw] px-[1.042vw] w-fit h-[1.891vw] bg-[#FFFFFF] rounded-[2.604vw]  border-[0.118vw] border-[#B3B3B3]">
          <img src={search_submit_icon} className="w-[1.042vw] " alt="" />
          <p className="font-[600] text-[0.773vw] text-[#5F6073]">Product List</p>
        </div>
      </form>



      <div className={`${styles.show_hide_content_container}`}>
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
                      <div onClick={()=> {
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

        {/* ? 1280 total section */}
        <form onSubmit={(e) => {
          if (InDebt) {
            e.preventDefault();
            setShowDebtSection(true)

            return;
          }

          Save(e);
          e.currentTarget.reset();

        }} className={`${styles.show} bg-[#FFFFFF] rounded-[0.729vw] px-[2.344vw] py-[1.563vw] flex flex-col justify-between `}>
          <div className="flex flex-col gap-[2.344vw] ">
            <div className="flex">
              <div className="">
                <p className="w-[10.417vw] h-[1.875vw] font-[600] text-[#5F6073] text-[0.768vw] ">Payment method</p>
                <div className="w-[10.417vw]  flex flex-col gap-[1.042vw]">
                  <label htmlFor="cash" className="flex text-[0.938vw] items-center gap-[0.26vw] text-[#5F6073] cursor-pointer">
                    <input
                      id="cash"
                      name="payment"
                      value={"Cash"}
                      type="radio"
                      required={true}
                      className="accent-[#0085F9]"
                      checked={Payment_method === "Cash"}
                      onChange={(e) => setPayment_method(e.target.value)}
                    />
                    Cash
                  </label>

                  <label htmlFor="transfer" className="flex w-[2vw] items-center text-[0.938vw] gap-[0.26vw] text-[#5F6073] cursor-pointer">
                    <input
                      id="transfer"
                      value={"Transfer"}
                      name="payment"
                      required={true}
                      type="radio"
                      className="accent-[#0085F9]"
                      checked={Payment_method === "Transfer"}
                      onChange={(e) => setPayment_method(e.target.value)}
                    />
                    Transfer
                  </label>
                </div>
              </div>
              <div className="">
                <p className="w-[10.417vw] h-[24px] font-[600] text-[#5F6073] text-[0.768vw]  text-end">In debt</p>
                <div className="w-[10.417vw]  h-[1.418vw] flex justify-end" >
                  <Toggle tuggleid={2} setIndebt={setInDebt} Indebt={InDebt} />
                </div>
              </div>
            </div>
            <div className="flex">
              <p className="w-[10.417vw] h-[24px] font-[600] text-[#5F6073] text-[1.182vw]">Total:</p>
              <p className="w-[10.417vw] h-[1.418vw] text-end text-[#0085F9] text-[1.182vw] font-[600]">{TotalPrice}</p>
            </div>
          </div>
          <button type="submit" className="h-[2.837vw] cursor-pointer border-none bg-[#47B841] rounded-[0.296vw] text-[1.182vw] text-[#ffff] font-[500]"> Save</button>

        </form>
      </div>

      {/* ? Debt Section with user information */}
      <div onClick={() => { setShowDebtSection(false) }} className={` ${ShowDebtSection ? "flex" : "hidden"} absolute top-[0] left-[0] h-full w-full bg-[#d9d9d991]  items-center justify-center`}>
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

      {/* ? Product list section */}
      <div onClick={() => { setShowProductListSection(false) }} className={` ${ShowProductListSection ? "flex" : "hidden"} absolute top-[0] left-[0] h-full w-full bg-[#d9d9d991] px-[3.546vw]  items-center justify-center`}>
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
              {filteredProducts?.map((item) => {
                return (
                  <div key={item?.id} className="flex  border-b-[.1vw] border-[#B3B3B3] py-[0.296vw] hover:border-[#0085F9]">
                    <div className={`w-full flex items-start `}>
                      <p className="text-[#0085F9] font-[500] text-[0.591vw]">{item?.Product?.product_name}</p>
                    </div>
                    <div className={` w-full flex justify-center items-start `}>
                      <p className="text-[#0085F9] font-[500] text-[0.591vw]">{item?.Average_Retail_price}</p>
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
                      <p className="text-[#0085F9] font-[500] text-[0.591vw]">{item?.Total_Amount}</p>
                    </div>
                    <div className={` w-full flex justify-end items-start`} >
                      <button
                        onClick={() => {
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


      <form onSubmit={(e) => {
        if (InDebt) {
          e.preventDefault();
          setShowDebtSection(true)

          return;
        }

        Save(e);
        e.currentTarget.reset();

      }} className={`${styles.hide} bg-[#FFFFFF] rounded-[0.729vw] p-[1.182vw] flex flex-col gap-[1.182vw]`}>
        <div className="flex flex-col">
          <div className="flex justify-between   border-b-[0.118vw] border-[#B3B3B3] py-[0.591vw]">
            <p className="w-[10.417vw] h-[24px] font-[600] text-[#5F6073] text-[1.182vw]">Total</p>
            <p className="w-[10.417vw] h-[24px] font-[600] text-[#5F6073] text-[0.768vw] ">Payment method</p>
            <p className="w-[10.417vw] h-[24px] font-[600] text-[#5F6073] text-[0.768vw]  text-end">In debt</p>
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
