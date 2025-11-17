import Search from "../components/Search/Search";
import AddLink from "../components/AddLink/AddLink";
import SuppliersList from "../components/SuppliersList/SuppliersList";
import useSuppliers from "../hooks/useSuppliers";

export default function AdminSuppliers() {
  const { data, isSuccess, isError, isLoading } = useSuppliers();

  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <h2 className="text-[#0085F9] text-[1.354vw] font-bold mb-[2.083vw] montserrat">
        Suppliers
      </h2>

      {/* search bar */}
      <Search />

      {/* items list */}
      <div className="mt-[1.042vw] flex items-center flex-wrap gap-[1.042vw]">
        <SuppliersList
          data={data}
          isLoading={isLoading}
          isError={isError}
          isSuccess={isSuccess}
        />

        {/* add new button */}

        <AddLink text={"Add New Supplier"} path={"/admin/add/suppliers"} />
      </div>
    </div>
  );
}
