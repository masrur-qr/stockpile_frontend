import styles from "../Sell.module.css";
import search_icon from "../../../../public/cashier-images/search.svg";

export default function Search() {
    return (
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
    );
}
