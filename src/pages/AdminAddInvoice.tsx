import FormCardLayout from "../components/FormCardLayout/FormCardLayout";
import Input from "../components/Input/Input";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export default function AdminAddInvoice() {
  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <div className="flex items-center gap-[1.563vw] mb-[2.083vw]">
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Invoices</h2>
        <div className="bg-[#0085F9] w-[0.521vw] h-[0.521vw] rounded-[100%]"></div>
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Add Invoice</h2>
      </div>
      <FormCardLayout title={"Invoice Information"}>
        <div className="py-[2.083vw] px-[2.083vw] bg-[#fff] rounded-bl-[1.042vw] rounded-br-[1.042vw] relative">
          <div className="flex items-center gap-[2.083vw]">
            <div className="">
              <Input
                // setValue={setFullName}
                // value={fullName}
                label={"Title *"}
                size={"medium"}
              />
            </div>
            <div className="text-[#5F6073] font-[600] text-[0.938vw]">
              <p className="mb-[0.521vw]">Choose Supplier *</p>
              <Select>
                <SelectTrigger className="w-[35.938vw] h-[2.292vw] border-[1.4px] rounded-[0.26vw] border-[#0085F9] outline-[#0085F9]  px-[1.563vw]">
                  <SelectValue
                    className="text-[#0085F9] text-[0.729vw] font-[600]"
                    placeholder="Status"
                  />
                </SelectTrigger>
                <SelectContent className="w-[35.938vw] mt-[1.042vw]  border-[1.4px] rounded-[0.26vw] border-[#0085F9] px-[1.563vw] py-[0.521vw]">
                  <SelectGroup>
                    <SelectItem
                      className="px-[1.563vw] mb-[1.042vw]"
                      value="Said Ahmad"
                    >
                      Said Ahmad
                    </SelectItem>
                    <SelectItem
                      className="px-[1.563vw] mb-[1.042vw]"
                      value="OOO Ray"
                    >
                      OOO Ray
                    </SelectItem>
                    <SelectItem className="px-[1.563vw] " value="Gena ">
                      Gena
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
          <button className="py-[0.703vw] px-[1.042vw] text-[white] bg-[#47B841] rounded-[0.625vw] inline-block mt-[3.125vw] no-underline border-none cursor-pointer">
            Save Invoice
          </button>
        </div>
      </FormCardLayout>
    </div>
  );
}
