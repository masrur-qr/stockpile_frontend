import { Link, Outlet } from "react-router";
import LogoImage from "../../../public/admin-images/logo.png";
import AdminAvatar from "../../../public/admin-images/avatar.png";

// Icons
import DashBoardIcon from "../../../public/admin-images/dashboard.png";
import InvoiceIcon from "../../../public/admin-images/invoice.png";
import SuppliersIcon from "../../../public/admin-images/suppliers.png";
import CategoriesIcon from "../../../public/admin-images/categories.png";
import UsersIcon from "../../../public/admin-images/users.png";
import LogOutIcon from "../../../public/admin-images/logout.png";
import { useState } from "react";

export default function AdminLayout() {
  const [open, setOpen] = useState(false);

  const handleOpenMenu = () => {
    setOpen(!open);
  };

  return (
    <div className="flex items-start">
      <div className="w-[15.625vw] h-[100vh] bg-[#0085F9] text-[#fff] py-[3.021vw] pl-[3.542vw] flex flex-col justify-between items-start">
        <div className="w-full">
          <div className="logo">
            <img className="w-[8.542vw]" src={LogoImage} alt="LogoImage" />
          </div>
          <div className="mt-[1.927vw] flex items-center gap-[0.521vw]">
            <img src={AdminAvatar} alt="AdminAvatar" />
            <div>
              <h3 className="font-medium text-[0.0.729vw]">Masrur</h3>
              <p className="text-[0.573vw]">shost@gmail.com</p>
            </div>
          </div>
          <div className="mt-[2.24vw] w-full">
            <div className="flex items-center gap-[0.781vw] mb-[1.146vw]">
              <img
                src={DashBoardIcon}
                alt="DashBoardIcon"
                className="w-[1.25vw] h-[1.25vw]"
              />
              <Link
                className="text-[#fff] text-[0.833vw] no-underline"
                to={"/admin/dashboard"}
              >
                Dashboard
              </Link>
            </div>
            <div className="flex items-center gap-[0.781vw] mb-[1.146vw]">
              <img
                src={InvoiceIcon}
                alt="DashBoardIcon"
                className="w-[1.25vw] h-[1.25vw]"
              />
              <Link
                className="text-[#fff] text-[0.833vw] no-underline"
                to={"/admin/invoice"}
              >
                Invoice
              </Link>
            </div>
            <div className="flex items-center gap-[0.781vw] mb-[1.146vw]">
              <img
                src={SuppliersIcon}
                alt="DashBoardIcon"
                className="w-[1.25vw] h-[1.25vw]"
              />
              <Link
                className="text-[#fff] text-[0.833vw] no-underline"
                to={"/admin/suppliers"}
              >
                Suppliers
              </Link>
            </div>
            <div className="flex items-center gap-[0.781vw] mb-[1.146vw]">
              <img
                src={CategoriesIcon}
                alt="DashBoardIcon"
                className="w-[1.25vw] h-[1.25vw]"
              />
              <Link
                className="text-[#fff] text-[0.833vw] no-underline"
                to={"/admin/categories"}
              >
                Categories
              </Link>
            </div>
            <div className="flex items-center gap-[0.781vw] mb-[1.146vw]">
              <img
                src={UsersIcon}
                alt="DashBoardIcon"
                className="w-[1.25vw] h-[1.25vw]"
              />
              <button
                onClick={handleOpenMenu}
                className="text-[#fff] text-[0.833vw] no-underline border-none bg-transparent cursor-pointer"
              >
                Users
              </button>
            </div>
            <div
              className={`border-l-[0.104vw] border-[#fff] ml-[0.521vw] ${
                open == false ? "h-[60px]" : "h-[0px]"
              } links-container`}
            >
              <div className="flex items-center bg-[#F3F4FF] h-[1.615vw] gap-[0.781vw] ml-[1.302vw] pl-[1.042vw] rounded-tl-[100vmax] rounded-bl-[100vmax] mb-[0.521vw]">
                <Link
                  className="text-[0.729vw] text-[#0085F9] no-underline"
                  to={"/admin/cashier"}
                >
                  Cashier
                </Link>
              </div>
              <div className="flex items-center gap-[0.781vw] ml-[1.302vw]">
                <Link
                  className="text-[#fff] text-[0.729vw] no-underline"
                  to={"/admin/users"}
                >
                  Admin
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-[0.781vw]">
          <img src={LogOutIcon} alt="LogOutIcon" />
          <Link
            className="text-[#fff] text-[0.833vw] no-underline"
            to={"/auth"}
          >
            LogOut
          </Link>
        </div>
      </div>
      <Outlet />
    </div>
  );
}
