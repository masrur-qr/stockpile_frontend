import { Link } from "react-router";
import PlusIcon from "../../public/images/plus.png";

export default function AdminSuppliers() {
  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <h2 className="text-[#0085F9] text-[1.354vw] font-bold mb-[2.083vw]">
        Suppliers
      </h2>

      {/* search bar */}
      <div>
        <input
          className="h-[1.667vw] w-[20.833vw] rounded-[100vmax] border-none px-[3.125vw]"
          type="text"
          placeholder="Поиск..."
        />
      </div>

      {/* items list */}
      <div className="mt-[1.042vw] flex items-center gap-[1.042vw]">
        <div className="w-[38.542vw] h-[4.688vw] bg-[#fff] rounded-[1.042vw] flex items-center gap-[1.042vw] p-[0.521vw]">
          <div className="bg-[#FA749E] w-[3.646vw] h-[3.646vw] rounded-[0.625vw]"></div>
          <div>
            <h4>
              <Link
                to={"/"}
                className="no-underline text-[0.833vw] font-semibold text-[#0085F9]"
              >
                Ahmad Varzob
              </Link>
            </h4>
            <div className="mt-[1.25vw]">
              <p className="text-[#A098AE] text-[0.625vw]">+992 93 432 42 34</p>
            </div>
          </div>
        </div>

        {/* add new button */}

        <h4 className="flex-2">
          <Link
            to={"/admin/suppliers"}
            className="text-[0.833vw] text-[#47B841] flex items-center gap-[1.563vw] no-underline h-[4.688vw] px-[1.042vw] border-[#47B841] rounded-[1.042vw] border-[0.104vw]"
          >
            <img src={PlusIcon} alt="" />
            <span>Add New Supplier</span>
          </Link>
        </h4>
      </div>
    </div>
  );
}
