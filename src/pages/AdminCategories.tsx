import { Link } from "react-router";
import Search from "../components/Search/Search";
import AddLink from "../components/AddLink/AddLink";

export default function AdminCategories() {
  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <h2 className="text-[#0085F9] text-[1.354vw] font-bold mb-[2.083vw]">
        Categories
      </h2>

      {/* search bar */}
      <Search />

      {/* Lists */}
      <div className="flex items-center mt-[1.042vw] gap-[1.042vw]">
        <Link
          to={"/"}
          className="block px-[0.521vw] py-[0.339vw] w-[19.01vw] h-[4.375vw] rounded-[1.042vw] bg-[#FFFFFF] "
        >
          <div className="bg-[#FA749E] w-[17.969vw] h-[1.354vw] rounded-[0.625vw]"></div>
          <h4 className="inline-block no-underline font-semibold text-[#0085F9] text-[0.833vw] mt-[1.042vw]">
            Ahmad Varzob
          </h4>
        </Link>

        {/* add new button */}
        <AddLink text="Add New category" path="/admin/add/categories"/>
      </div>
    </div>
  );
}
