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
import { useState, useEffect } from "react";

export default function AdminLayout() {
  const [open, setOpen] = useState<boolean>(() => {
    try {
      const v = localStorage.getItem("adminOpen");
      return v ? v === "true" : false;
    } catch {
      return false;
    }
  });

  const [open2, setOpen2] = useState<boolean>(() => {
    try {
      const v = localStorage.getItem("adminOpen2");
      return v ? v === "true" : false;
    } catch {
      return false;
    }
  });

  const [active, setActive] = useState<number>(() => {
    try {
      const v = localStorage.getItem("adminActive");
      return v ? Number(v) : 1;
    } catch {
      return 1;
    }
  });

  // wrapper to persist active tab so it survives refresh
  const handleSetActive = (id: number) => {
    setActive(id);
    try {
      localStorage.setItem("adminActive", String(id));
    } catch {
      console.log();
    }
  };

  const handleOpenMenu = () => {
    const newOpen = !open;
    setOpen(newOpen);
    try {
      localStorage.setItem("adminOpen", String(newOpen));
    } catch {
      console.log();
    }
  };

  const handleOpenMenu2 = () => {
    const newOpen = !open2;
    setOpen2(newOpen);
    try {
      localStorage.setItem("adminOpen2", String(newOpen));
    } catch {
      console.log();
    }
  };

  // keep localStorage and state in sync if storage was changed elsewhere
  useEffect(() => {
    try {
      const v = localStorage.getItem("adminActive");
      if (v && Number(v) !== active) {
        setActive(Number(v));
      }
    } catch {
      console.log();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex items-start">
      <div className="w-[15.625vw] h-[100vh] bg-[#0085F9] text-[#fff] py-[3.021vw] pl-[3.542vw] flex flex-col justify-between items-start">
        <div className="w-full">
          <div className="logo w-full flex pl-[3vw] ">
            <img className="w-[3.125vw] h-[2.865vw]" src={LogoImage} alt="LogoImage" />
          </div>
          <div className="mt-[1.927vw] flex items-center gap-[0.521vw]">
            <img
              src={AdminAvatar}
              alt="AdminAvatar"
              className="w-[2.604vw] h-[2.604vw]"
            />
            <div>
              <h3 className="font-medium text-[0.729vw]">Masrur</h3>
              <p className="text-[0.573vw]">shost@gmail.com</p>
            </div>
          </div>
          <div className="mt-[2.24vw] w-full">
            <div
              onClick={() => handleSetActive(1)}
              className="flex items-center gap-[0.781vw] mb-[0.729vw]"
            >
              <img
                src={DashBoardIcon}
                alt="DashBoardIcon"
                className="w-[1.25vw] h-[1.25vw]"
              />
              <Link
                className={`${
                  active == 1 ? "bg-[#fff] text-[#0085F9]" : "text-[#fff]"
                } text-[0.833vw] no-underline rounded-tl-[100vmax] rounded-bl-[100vmax] w-full py-[0.417vw] pl-[0.781vw] links`}
                to={"/admin/dashboard"}
              >
                Dashboard
              </Link>
            </div>
            <div className="flex items-center gap-[0.781vw] my-[1.146vw]">
              <img
                src={InvoiceIcon}
                alt="DashBoardIcon"
                className="w-[1.25vw] h-[1.25vw]"
              />
              <button
                onClick={handleOpenMenu2}
                className="text-[#fff] text-[0.833vw] pl-[0.781vw] no-underline border-none bg-transparent cursor-pointer"
              >
                Invoice
              </button>
            </div>
            <div
              className={`border-l-[0.104vw] border-[#fff] ml-[0.521vw]  ${
                open2 == true ? "h-[3.846vw] opacity-[1] mb-[1.146vw]" : "h-[0px] opacity-[0] mb-[0vw]"
              } links-container`}
            >
              <div
                className={`${
                  active == 8 ? "bg-[#F3F4FF] text-[#0085F9]" : "text-[#fff]"
                } flex items-center gap-[0.781vw] ml-[1.302vw] h-[1.615vw] pl-[1.042vw] rounded-tl-[100vmax] rounded-bl-[100vmax] mb-[0.521vw] links`}
              >
                <Link
                  onClick={() => handleSetActive(8)}
                  className={`${
                    active == 8 ? "text-[#0085F9]" : "text-[#fff]"
                  } text-[0.729vw]  no-underline links`}
                  to={"/admin/products-list"}
                >
                  Products list
                </Link>
              </div>
              <div
                className={`${
                  active == 9 ? "bg-[#F3F4FF] text-[#0085F9]" : "text-[#fff]"
                } flex items-center gap-[0.781vw] ml-[1.302vw] h-[1.615vw] pl-[1.042vw] rounded-tl-[100vmax] rounded-bl-[100vmax] mb-[0.521vw] links`}
              >
                <Link
                  onClick={() => handleSetActive(9)}
                  className={`${
                    active == 9 ? "text-[#0085F9]" : "text-[#fff]"
                  } text-[0.729vw]  no-underline links`}
                  to={"/admin/invoice-list"}
                >
                  Invoice List
                </Link>
              </div>
            </div>
            {/* <div
              onClick={() => handleSetActive(2)}
              className="flex items-center gap-[0.781vw] mb-[0.729vw]"
            >
              <img
                src={InvoiceIcon}
                alt="DashBoardIcon"
                className="w-[1.25vw] h-[1.25vw]"
              />
              <Link
                className={`${
                  active == 2 ? "bg-[#fff] text-[#0085F9]" : "text-[#fff]"
                } text-[0.833vw] no-underline rounded-tl-[100vmax] rounded-bl-[100vmax] w-full py-[0.417vw] pl-[0.781vw] links`}
                to={"/admin/invoice"}
              >
                Invoice
              </Link>
            </div> */}
            <div
              onClick={() => handleSetActive(3)}
              className="flex items-center gap-[0.781vw] mb-[1.146vw]"
            >
              <img
                src={SuppliersIcon}
                alt="DashBoardIcon"
                className="w-[1.25vw] h-[1.25vw]"
              />
              <Link
                className={`${
                  active == 3 ? "bg-[#fff] text-[#0085F9]" : "text-[#fff]"
                } text-[0.833vw] no-underline rounded-tl-[100vmax] rounded-bl-[100vmax] w-full py-[0.417vw] pl-[0.781vw] links`}
                to={"/admin/suppliers"}
              >
                Suppliers
              </Link>
            </div>
            <div
              onClick={() => handleSetActive(4)}
              className="flex items-center gap-[0.781vw] mb-[1.146vw]"
            >
              <img
                src={CategoriesIcon}
                alt="DashBoardIcon"
                className="w-[1.25vw] h-[1.25vw]"
              />
              <Link
                className={`${
                  active == 4 ? "bg-[#fff] text-[#0085F9]" : "text-[#fff]"
                } text-[0.833vw] no-underline rounded-tl-[100vmax] rounded-bl-[100vmax] w-full py-[0.417vw] pl-[0.781vw] links`}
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
                className="text-[#fff] text-[0.833vw] pl-[0.781vw] no-underline border-none bg-transparent cursor-pointer"
              >
                Users
              </button>
            </div>
            <div
              className={`border-l-[0.104vw] border-[#fff] ml-[0.521vw] ${
                open == true ? "h-[3.846vw] opacity-[1]" : "h-[0px] opacity-[0]"
              } links-container`}
            >
              <div
                className={`${
                  active == 6 ? "bg-[#F3F4FF] text-[#0085F9]" : "text-[#fff]"
                } flex items-center gap-[0.781vw] ml-[1.302vw] h-[1.615vw] pl-[1.042vw] rounded-tl-[100vmax] rounded-bl-[100vmax] mb-[0.521vw] links`}
              >
                <Link
                  onClick={() => handleSetActive(6)}
                  className={`${
                    active == 6 ? "text-[#0085F9]" : "text-[#fff]"
                  } text-[0.729vw]  no-underline links`}
                  to={"/admin/cashier"}
                >
                  Cashier
                </Link>
              </div>
              <div
                className={`${
                  active == 7 ? "bg-[#F3F4FF] text-[#0085F9]" : "text-[#fff]"
                } flex items-center gap-[0.781vw] ml-[1.302vw] h-[1.615vw] pl-[1.042vw] rounded-tl-[100vmax] rounded-bl-[100vmax] mb-[0.521vw] links`}
              >
                <Link
                  onClick={() => handleSetActive(7)}
                  className={`${
                    active == 7 ? "text-[#0085F9]" : "text-[#fff]"
                  } text-[0.729vw]  no-underline links`}
                  to={"/admin/users"}
                >
                  Admin
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-[0.781vw]">
          <img
            src={LogOutIcon}
            alt="LogOutIcon"
            className="w-[1.25vw] h-[1.25vw]"
          />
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
