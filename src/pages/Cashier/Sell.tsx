// Icons
import search_submit_icon from "../../../public/cashier-images/searchsubmit.svg";
import styles from "./Sell.module.css";
import { useEffect, useState } from "react";

import Toggle from "./Components/Toggle";
import ProductList from "./Components/ProductList";
import SellProductList from "./Components/SellProductList";
import Search from "./Components/Search";
import DebtSection from "./Components/DebtSection";
import Modal from "./Components/Modal";
import { cartService } from "../../services/cart.service";
import type { ICart, IDebt } from "../../types/index";
import { useMutation } from "@tanstack/react-query";
import useAvailableProducts from "../../hooks/useCart";
import axios from "axios";




export default function Sell() {
  const [InDebt, setInDebt] = useState(false)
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


  // ? Requests Section
  const { refetch, isError: ErrorProductList, error: ErrorProductListData } = useAvailableProducts(false);

  const {
    mutate: handleCreateCart,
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
  useEffect(() => {
    if (ShowProductListSection && axios.isAxiosError(ErrorProductListData)) {
      createModal("error", `Error: ${ErrorProductListData.response?.data}`);
    }
  }, [ErrorProductList]);

  // ? Increments the total price
  useEffect(() => {
    if (SearchData.length == 0) {
      setTotalPrice(0)
    }
    SearchData.map((item) => {
      setTotalPrice(prev => (item?.average_price * item?.amount))
    })
  }, [SearchData]);

  // ? Create modal appending it data into list
  const createModal = (type: string, text: string) => {
    const id = Date.now(); // unique ID

    setShowModel(prev => [
      ...prev,
      { id, type, text, visible: true }
    ]);

  };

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
    console.log("sadasda");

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
        }
        return text;
      })
      .then((result) => {
        const product = JSON.parse(result);

        if (product.length == 1) return;
        UpdateSearchData(product)

      })
      .catch((error) => console.log(error)
      );

  };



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
          <Search />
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
        <SellProductList SearchData={SearchData} setSearchData={setSearchData} />
        {/* ? 1280 total section */}
        <form onSubmit={(e) => {
          if (InDebt) {
            e.preventDefault();
            setShowDebtSection(true)

            return;
          }

          Save(e);
          e.currentTarget.reset();

        }} className={`${styles.show} bg-[#FFFFFF] rounded-[0.729vw] px-[2.344vw] py-[2.578vw] flex flex-col justify-between `}>
          <div className="flex flex-col justify-between h-full ">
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
                      className="accent-[#0085F9] w-[1.25vw] h-[1.25vw]"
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
                      className="accent-[#0085F9] w-[1.25vw] h-[1.25vw]"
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
          <button type="submit" className="h-[2.837vw] cursor-pointer border-none bg-[#47B841] rounded-[0.296vw] text-[1.182vw] text-[#ffff] font-[500]">Save</button>

        </form>
      </div>


      {/* ? Debt Section with user information */}
      <DebtSection Debt={Debt} ShowDebtSection={ShowDebtSection} setShowDebtSection={setShowDebtSection} />
      {/* ? Product list section */}
      <ProductList ShowProductListSection={ShowProductListSection} UpdateSearchData={UpdateSearchData} setShowProductListSection={setShowProductListSection} AvailableProduct={AvailableProduct} />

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
