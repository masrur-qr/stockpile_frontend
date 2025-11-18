import { useState } from "react";
import FormCardLayout from "../components/FormCardLayout/FormCardLayout";
import Input from "../components/Input/Input";
import SubmitButton from "../components/SubmitButton/SubmitButton";
import { useMutation } from "@tanstack/react-query";
import { categoryService } from "../services/category.service";
import type { ICategory } from "../types/index";

export default function AdminAddCategory() {
  const [title, setTitle] = useState("");
  const [color, setColor] = useState("");

  const {
    mutate: handleAddCategory,
    isPending,
    isError,
    isSuccess,
  } = useMutation({
    mutationFn: (newCategory: Omit<ICategory, "id">) =>
      categoryService.addCategory(newCategory),
  });

  const submitCategory = () => {
    const newCategory = {
      title: title,
      color_code: color || null,
    };
    handleAddCategory(newCategory);
  };

  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <div className="flex items-center gap-[1.563vw] mb-[2.083vw]">
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Categories</h2>
        <div className="bg-[#0085F9] w-[0.521vw] h-[0.521vw] rounded-[100%]"></div>
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">
          Add New Category
        </h2>
      </div>
      <FormCardLayout title={"Suppliers Information"}>
        <div className="py-[2.083vw] px-[2.083vw] bg-[#fff] rounded-bl-[1.042vw] rounded-br-[1.042vw] flex items-start gap-[2.083vw] relative">
          {/* Form state banners */}
          <div className="absolute top-[1.042vw] right-[2.083vw]">
            {isPending && (
              <div
                role="status"
                className="flex items-center gap-2 bg-[#FFF8E1] text-[#805500] px-3 py-1 rounded"
              >
                <svg
                  className="animate-spin w-[0.938vw] h-[0.938vw]"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    opacity="0.25"
                  />
                  <path
                    d="M22 12a10 10 0 00-10-10"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-[0.729vw]">Submitting...</span>
              </div>
            )}
            {!isPending && isError && (
              <div className="bg-[#FFECEC] text-[#A20000] px-3 py-1 rounded text-[0.729vw]">
                Error submitting category. Please try again.
              </div>
            )}
            {!isPending && typeof isSuccess !== "undefined" && isSuccess && (
              <div className="bg-[#ECFFF0] text-[#076A00] px-3 py-1 rounded text-[0.729vw]">
                Category added successfully.
              </div>
            )}
          </div>

          <div className={isPending ? "pointer-events-none opacity-60" : ""}>
            <span className="text-[#5F6073] text-[0.938vw] font-[600]">
              Choose Color label
            </span>
            <input
              value={color}
              onChange={(e) => setColor(e.target.value)}
              id="color"
              type="color"
              aria-label="Choose category color"
              className="hidden opacity-[0]"
            />
            <div className="w-[11.458vw] h-[4.115vw] rounded-[0.521vw] border-dashed border-[#0085F9] flex items-center justify-center mt-[1.042vw]">
              <label
                htmlFor="color"
                className="flex items-center gap-3 cursor-pointer"
              >
                <div
                  className="w-[1.25vw] h-[1.25vw] rounded"
                  style={{
                    background: color || "#ffffff",
                    border: "1px solid #e5e7eb",
                  }}
                  aria-hidden
                />
                <span className="text-[0.729vw] text-[#B3B3B3]">
                  {color ? color.toUpperCase() : "Click to choose color"}
                </span>
              </label>
            </div>
          </div>

          <div
            className={
              isPending ? "pointer-events-none opacity-60 flex-1" : "flex-1"
            }
          >
            <Input
              value={title}
              setValue={setTitle}
              label={"Title"}
              size={"large"}
              aria-label="Category title"
            />
            {/* Client-side validation */}
            {title.trim() === "" && (
              <div className="text-[#A20000] text-[0.729vw] mt-[0.5vw]">
                Title is required.
              </div>
            )}

            <div className="mt-[1.875vw] flex items-center gap-4">
              <SubmitButton
                submitFunction={submitCategory}
                text={
                  isPending
                    ? "Adding..."
                    : typeof isSuccess !== "undefined" && isSuccess
                    ? "Added"
                    : "Add Category"
                }
                disabled={isPending || title.trim() === "" || !color}
              />
              {/* Reset / Clear button shown after success */}
              {typeof isSuccess !== "undefined" && isSuccess && (
                <button
                  type="button"
                  onClick={() => {
                    setTitle("");
                    setColor("");
                  }}
                  className="text-[0.833vw] px-4 py-2 bg-[#F3F4FF] text-[#0085F9] rounded"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Inline error message from server (if available) */}
            {isError && (
              <div className="mt-[0.875vw] text-[0.729vw] text-[#A20000]">
                Failed to add category. Check console for details.
              </div>
            )}
          </div>
        </div>
      </FormCardLayout>
      {/* </div></div> */}
    </div>
  );
}
