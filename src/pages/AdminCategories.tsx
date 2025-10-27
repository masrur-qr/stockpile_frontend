import { Link } from "react-router";
import PlusIcon from "../../public/images/plus.png";

export default function AdminCategories() {
  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <h2 className="text-[#0085F9] text-[1.354vw] font-bold mb-[2.083vw]">
        Categories
      </h2>

      {/* search bar */}
      <div>
        <input
          className="h-[1.667vw] w-[20.833vw] rounded-[100vmax] border-none px-[3.125vw]"
          type="text"
          placeholder="Поиск..."
        />
      </div>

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
        <h4 className="flex-2">
          <Link
            to={"/admin/suppliers"}
            className="text-[0.833vw] text-[#47B841] flex items-center gap-[1.563vw] no-underline h-[4.688vw] px-[1.042vw] border-[#47B841] rounded-[1.042vw] border-[0.104vw]"
          >
            <img src={PlusIcon} alt="" />
            <span>Add New Category</span>
          </Link>
        </h4>
      </div>
    </div>
  );
}
