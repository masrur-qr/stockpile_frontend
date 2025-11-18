import Search from "../components/Search/Search";
import AddLink from "../components/AddLink/AddLink";
import useCategories from "../hooks/useCategories";
import CategoryList from "../components/CategoryList/CategoryList";

export default function AdminCategories() {
  const { data, isSuccess, isError, isLoading } = useCategories();

  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <h2 className="text-[#0085F9] text-[1.354vw] font-bold mb-[2.083vw]">
        Categories
      </h2>

      {/* search bar */}
      <Search />

      {/* Lists */}
      <div className="flex items-center flex-wrap mt-[1.042vw] gap-[1.042vw]">
        <CategoryList
          data={data}
          isLoading={isLoading}
          isError={isError}
          isSuccess={isSuccess}
        />

        {/* add new button */}
        <AddLink text="Add New category" path="/admin/add/categories" />
      </div>
    </div>
  );
}
