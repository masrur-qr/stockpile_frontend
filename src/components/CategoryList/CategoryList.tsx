import type { ICategory } from "../../types/index";
import { Link } from "react-router";
import { normalizeColor } from "../../utils";
import React from "react";

export default function CategoryList({
  data,
  isLoading,
  isError,
  isSuccess,
}: {
  data?: ICategory[];
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
}) {
  return (
    <React.Fragment>
      {isLoading &&
        Array.from({ length: data?.length || 3 }).map((_, i) => (
          <div
            key={i}
            className="block px-[0.521vw] py-[0.339vw] w-[19.01vw] h-[4.375vw] rounded-[1.042vw] bg-[#FFFFFF] animate-pulse"
          >
            <div className="w-[17.969vw] h-[1.354vw] rounded-[0.625vw] bg-gray-200 mb-[1.042vw]" />
            <div className="w-[10vw] h-[0.833vw] rounded bg-gray-200" />
          </div>
        ))}

      {isError && (
        <div className="block px-[0.521vw] py-[0.339vw] w-[19.01vw] h-[4.375vw] rounded-[1.042vw] bg-[#FFFFFF] flex items-center justify-center text-[#E11D48]">
          Error loading categories
        </div>
      )}

      {isSuccess && data && data.length > 0 ? (
        data.map((category: ICategory) => {
          return (
            <Link
              key={category.id}
              to={"/"}
              className="block px-[0.521vw] py-[0.339vw] w-[19.01vw] h-[4.375vw] rounded-[1.042vw] bg-[#FFFFFF] "
            >
              <div
                style={{
                  backgroundColor: normalizeColor(category.color_code),
                }}
                className="w-[17.969vw] h-[1.354vw] rounded-[0.625vw]"
              ></div>
              <h4 className="inline-block no-underline font-semibold text-[#0085F9] text-[0.833vw] mt-[1.042vw]">
                {category.title}
              </h4>
            </Link>
          );
        })
      ) : (
        // empty state
        <div className="block px-[0.521vw] py-[0.339vw] w-[19.01vw] h-[4.375vw] rounded-[1.042vw] bg-[#FFFFFF] flex items-center justify-center text-[#6B7280]">
          No categories found
        </div>
      )}
    </React.Fragment>
  );
}
