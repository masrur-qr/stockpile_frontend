import { Link } from "react-router-dom";
import Search from "../components/Search/Search";
import AddLink from "../components/AddLink/AddLink";
import { useQuery } from "@tanstack/react-query";

interface Category {
  id: string | number;
  title: string;
  color_code?: string | null;
}

const getData = async (): Promise<Category[]> => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/get/category`, {
    mode: "cors",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const json = await response.json();
  return json as Category[];
};

const normalizeColor = (c?: string | null) => {
  if (!c) return undefined;
  const trimmed = c.trim();
  return trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
};

export default function AdminCategories() {
  const { data } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: getData,
  });

  console.log(data);

  // if (isLoading) return <div>Loading...</div>;
  // if (error) return <div>Error loading categories</div>;

  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <h2 className="text-[#0085F9] text-[1.354vw] font-bold mb-[2.083vw]">
        Categories
      </h2>

      {/* search bar */}
      <Search />

      {/* Lists */}
      <div className="flex items-center mt-[1.042vw] gap-[1.042vw]">
        {data?.map((category) => {
          return (
            <Link
              key={category.id}
              to={"/"}
              className="block px-[0.521vw] py-[0.339vw] w-[19.01vw] h-[4.375vw] rounded-[1.042vw] bg-[#FFFFFF] "
            >
              <div
                style={{ backgroundColor: normalizeColor(category.color_code) }}
                className="w-[17.969vw] h-[1.354vw] rounded-[0.625vw]"
              ></div>
              <h4 className="inline-block no-underline font-semibold text-[#0085F9] text-[0.833vw] mt-[1.042vw]">
                {category.title}
              </h4>
            </Link>
          );
        })}

        {/* add new button */}
        <AddLink text="Add New category" path="/admin/add/categories" />
      </div>
    </div>
  );
}
