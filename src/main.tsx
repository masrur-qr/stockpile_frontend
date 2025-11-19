// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

// Pages
import { BrowserRouter, Routes, Route } from "react-router";
import MainLayout from "./layouts/MainLayout/MainLayout.tsx";
import Home from "./pages/Home.tsx";
import AdminLayout from "./layouts/AdminLayout/AdminLayout.tsx";
import AdminDashboard from "./pages/AdminDashboard.tsx";
import AuthLayout from "./layouts/AuthLayout/AuthLayout.tsx";
import Login from "./pages/Login.tsx";
import AdminCategories from "./pages/AdminCategories.tsx";
import AdminCashier from "./pages/AdminCashier.tsx";
import AdminUsers from "./pages/AdminUsers.tsx";
import AdminInvoice from "./pages/AdminInvoice.tsx";
import AdminSuppliers from "./pages/AdminSuppliers.tsx";
import AdminAddSuppliers from "./pages/AdminAddSuppliers.tsx";
import AdminAddCategory from "./pages/AdminAddCategory.tsx";
import AdminAddCashier from "./pages/AdminAddCashier.tsx";
import AdminAddUser from "./pages/AdminAddUser.tsx";
import AdminProductsList from "./pages/AdminProductsList.tsx";
import AdminInvoiceList from "./pages/AdminInvoiceList.tsx";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import AdminAddInvoice from "./pages/AdminAddInvoice.tsx";

const queryClient = new QueryClient();
// /register/invoice
// {
//     "Supplier_id": "690de4057708408da883a3d2",
//     "Title": "sabzavot"
// }

// /get/invoice

// /update/invoice?invoice_id=690f1c6072cefd2b0d64c23f
// /update/invoice?invoice_id=690f1c6072cefd2b0d64c23f

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="auth" element={<Login />} />
        </Route>
        <Route path="admin" element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/invoice" element={<AdminInvoice />} />
          <Route path="/admin/add/invoice" element={<AdminAddInvoice />} />
          <Route path="/admin/products-list" element={<AdminProductsList />} />
          <Route path="/admin/invoice-list" element={<AdminInvoiceList />} />
          <Route path="/admin/suppliers" element={<AdminSuppliers />} />
          <Route path="/admin/add/suppliers" element={<AdminAddSuppliers />} />
          <Route path="/admin/categories" element={<AdminCategories />} />
          <Route path="/admin/add/categories" element={<AdminAddCategory />} />
          <Route path="/admin/cashier" element={<AdminCashier />} />
          <Route path="/admin/add/cashier" element={<AdminAddCashier />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/add/users" element={<AdminAddUser />} />
        </Route>
      </Routes>
    </BrowserRouter>
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>
);
