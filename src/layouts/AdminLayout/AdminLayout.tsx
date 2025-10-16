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

export default function AdminLayout() {
  return (
    <div className="flex items-start">
      <div className="w-[15.625vw] h-[100vh] bg-[#0085F9] text-[#fff] py-[3.021vw] px-[3.542vw] flex flex-col justify-between items-start">
        <div>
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
          <div className="mt-[2.24vw]">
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
              <Link
                className="text-[#fff] text-[0.833vw] no-underline"
                to={"/admin/cashier"}
              >
                Cashier
              </Link>
            </div>
            <div className="flex items-center gap-[0.781vw]">
              <img
                src={UsersIcon}
                alt="DashBoardIcon"
                className="w-[1.25vw] h-[1.25vw]"
              />
              <Link
                className="text-[#fff] text-[0.833vw] no-underline"
                to={"/admin/users"}
              >
                Users
              </Link>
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
