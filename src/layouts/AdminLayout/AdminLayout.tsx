import { Link, Outlet } from "react-router";

export default function AdminLayout() {
  return (
    <div>
      <p>
        <Link to={"/"}>Home</Link>
      </p>
      <div>
        <p>
          <Link to={"/admin/dashboard"}>Dashboard</Link>
        </p>
        <p>
          <Link to={"/admin/invoice"}>Invoice</Link>
        </p>
        <p>
          <Link to={"/admin/suppliers"}>Suppliers</Link>
        </p>
        <p>
          <Link to={"/admin/categories"}>Categories</Link>
        </p>
        <p>
          <Link to={"/admin/cashier"}>Cashier</Link>
        </p>
        <p>
          <Link to={"/admin/users"}>Users</Link>
        </p>
      </div>
      <Outlet />
    </div>
  );
}
