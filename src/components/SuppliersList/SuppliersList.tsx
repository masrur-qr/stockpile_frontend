import React from "react";
import type { ISupplier } from "../../types";
import { normalizeColor } from "../../utils";
import { Link } from "react-router";

export default function SuppliersList({
  data,
  isSuccess,
  isError,
  isLoading,
}: {
  data?: ISupplier[];
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
}) {
  return (
    <React.Fragment>
      {isLoading && (
        <div className="text-center text-[#A098AE]">Loading...</div>
      )}
      {isError && (
        <div className="text-center text-red-500">Error loading suppliers</div>
      )}
      {isSuccess && data && data.length > 0
        ? data.map((supplier: ISupplier) => (
            <div
              key={supplier.id}
              className="w-[38.542vw] h-[4.688vw] bg-[#fff] rounded-[1.042vw] flex items-center gap-[1.042vw] p-[0.521vw]"
            >
              <div
                style={{
                  backgroundColor: normalizeColor(supplier.color_code),
                }}
                className="w-[3.646vw] h-[3.646vw] rounded-[0.625vw]"
              ></div>
              <div>
                <h4>
                  <Link
                    to={"/"}
                    className="no-underline text-[0.833vw] font-semibold text-[#0085F9]"
                  >
                    {supplier.name}
                  </Link>
                </h4>
                <div className="mt-[1.25vw]">
                  <p className="text-[#A098AE] text-[0.625vw]">
                    {supplier.phone}
                  </p>
                </div>
              </div>
            </div>
          ))
        : isSuccess && (
            <div className="text-center text-[#A098AE]">No suppliers found</div>
          )}
    </React.Fragment>
  );
}
