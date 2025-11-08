import { Link } from "react-router";
import ProductsFilter from "../components/ProductsFilter/ProductsFilter";

export default function AdminProductsList() {
  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <div className="flex items-center gap-[1.563vw] mb-[2.083vw]">
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Products</h2>
        {/* <div className="bg-[#0085F9] w-[0.521vw] h-[0.521vw] rounded-[100%]"></div>
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Admin</h2> */}
      </div>

      <div className="flex items-center justify-between">
        <ProductsFilter />
        <Link
          to={"/"}
          className="px-[2.083vw] py-[0.703vw] bg-[#47B841] rounded-[490.104vw] text-[#fff] no-underline text-[0.833vw] font-[600] rounded-[0.521vw] hover:bg-[#3DA338] transition duration-300 ease-in-out"
        >
          Add Product
        </Link>
      </div>
    </div>
  );
}
