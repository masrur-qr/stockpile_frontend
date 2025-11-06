import { Link } from "react-router";
import Search from "../components/Search/Search";
import AddLink from "../components/AddLink/AddLink";

export default function AdminCashier() {
  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <div className="flex items-center gap-[1.563vw] mb-[2.083vw]">
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Users</h2>
        <div className="bg-[#0085F9] w-[0.521vw] h-[0.521vw] rounded-[100%]"></div>
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Cashiers</h2>
      </div>

      {/* search bar */}
      <Search />

      {/* items list */}
      <div className="mt-[1.042vw] flex items-center flex-wrap gap-[1.042vw]">
        <div className="flex-1 flex items-center flex-wrap bg-[#fff] rounded-[1.042vw] gap-[1.042vw]">
          <div className="min-w-[19.01vw] max-w-[39.063vw] flex-1 h-[4.688vw] bg-white rounded-[1.042vw] flex items-center gap-[1.042vw] p-[0.521vw] overflow-hidden">
            <div className="bg-[#FA749E] w-[3.646vw] h-[3.646vw] rounded-[0.625vw] shrink-0"></div>
            <div className="min-w-0 overflow-hidden text-ellipsis">
              <h4 className="truncate">
                <Link
                  to="/"
                  className="no-underline text-[0.833vw] font-semibold text-[#0085F9] block truncate"
                >
                  Masrur Qurbonmamaodv
                </Link>
              </h4>
              <div className="mt-[0.4vw]">
                <p className="text-[#A098AE] text-[0.729vw] truncate">
                  <span className="font-[600]">Ghost</span> +992 93 432 42 34
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 flex items-center flex-wrap bg-[#fff] rounded-[1.042vw] gap-[1.042vw]">
          <div className="min-w-[19.01vw] max-w-[39.063vw] flex-1 h-[4.688vw] bg-white rounded-[1.042vw] flex items-center gap-[1.042vw] p-[0.521vw] overflow-hidden">
            <div className="bg-[#FA749E] w-[3.646vw] h-[3.646vw] rounded-[0.625vw] shrink-0"></div>
            <div className="min-w-0 overflow-hidden text-ellipsis">
              <h4 className="truncate">
                <Link
                  to="/"
                  className="no-underline text-[0.833vw] font-semibold text-[#0085F9] block truncate"
                >
                  Masrur Qurbonmamaodv
                </Link>
              </h4>
              <div className="mt-[0.4vw]">
                <p className="text-[#A098AE] text-[0.729vw] truncate">
                  <span className="font-[600]">Ghost</span> +992 93 432 42 34
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 flex items-center flex-wrap bg-[#fff] rounded-[1.042vw] gap-[1.042vw]">
          <div className="min-w-[19.01vw] max-w-[39.063vw] flex-1 h-[4.688vw] bg-white rounded-[1.042vw] flex items-center gap-[1.042vw] p-[0.521vw] overflow-hidden">
            <div className="bg-[#FA749E] w-[3.646vw] h-[3.646vw] rounded-[0.625vw] shrink-0"></div>
            <div className="min-w-0 overflow-hidden text-ellipsis">
              <h4 className="truncate">
                <Link
                  to="/"
                  className="no-underline text-[0.833vw] font-semibold text-[#0085F9] block truncate"
                >
                  Masrur Qurbonmamaodv
                </Link>
              </h4>
              <div className="mt-[0.4vw]">
                <p className="text-[#A098AE] text-[0.729vw] truncate">
                  <span className="font-[600]">Ghost</span> +992 93 432 42 34
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 flex items-center flex-wrap bg-[#fff] rounded-[1.042vw] gap-[1.042vw]">
          <div className="min-w-[19.01vw] max-w-[39.063vw] flex-1 h-[4.688vw] bg-white rounded-[1.042vw] flex items-center gap-[1.042vw] p-[0.521vw] overflow-hidden">
            <div className="bg-[#FA749E] w-[3.646vw] h-[3.646vw] rounded-[0.625vw] shrink-0"></div>
            <div className="min-w-0 overflow-hidden text-ellipsis">
              <h4 className="truncate">
                <Link
                  to="/"
                  className="no-underline text-[0.833vw] font-semibold text-[#0085F9] block truncate"
                >
                  Masrur Qurbonmamaodv
                </Link>
              </h4>
              <div className="mt-[0.4vw]">
                <p className="text-[#A098AE] text-[0.729vw] truncate">
                  <span className="font-[600]">Ghost</span> +992 93 432 42 34
                </p>
              </div>
            </div>
          </div>
        </div>

        <AddLink text="Add Cashier" path="/admin/add/cashier" />
      </div>
    </div>
  );
}
