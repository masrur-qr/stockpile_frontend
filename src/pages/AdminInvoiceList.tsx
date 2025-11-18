import InvoiceTable from "../components/InvoiceTable/InvoiceTable";
import Search from "../components/Search/Search";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

import { Calendar } from "..//components/ui/calendar";
import { useState } from "react";

export default function AdminInvoiceList() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <div className="flex items-center gap-[1.563vw] mb-[2.083vw]">
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Invoices</h2>
        {/* <div className="bg-[#0085F9] w-[0.521vw] h-[0.521vw] rounded-[100%]"></div>
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Admin</h2> */}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[1.042vw]">
          {/* supplier */}
          <Select>
            <SelectTrigger className="w-[10.417vw] border-[2px] border-[#0085F9] outline-[#0085F9] bg-[#F3F4FF] px-[1.563vw] py-[0.781vw] rounded-[156.25vw]">
              <SelectValue
                className="text-[#0085F9] text-[0.729vw] font-[600]"
                placeholder="Supplier"
              />
            </SelectTrigger>
            <SelectContent className="w-[10.417vw] mt-[1.042vw] bg-[#F3F4FF] border-[2px] border-[#0085F9] rouneded-[0.521vw] px-[1.563vw] py-[0.521vw]">
              <SelectGroup>
                <SelectItem
                  className="px-[1.563vw] mb-[1.042vw]"
                  value="OOO Ray"
                >
                  OOO Ray
                </SelectItem>
                <SelectItem className="px-[1.563vw] " value="Lale">
                  Lale
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          {/* status */}
          <Select>
            <SelectTrigger className="w-[10.417vw] border-[2px] border-[#0085F9] outline-[#0085F9] bg-[#F3F4FF] px-[1.563vw] py-[0.781vw] rounded-[156.25vw]">
              <SelectValue
                className="text-[#0085F9] text-[0.729vw] font-[600]"
                placeholder="Status"
              />
            </SelectTrigger>
            <SelectContent className="w-[10.417vw] mt-[1.042vw] bg-[#F3F4FF] border-[2px] border-[#0085F9] rouneded-[0.521vw] px-[1.563vw] py-[0.521vw]">
              <SelectGroup>
                <SelectItem className="px-[1.563vw] mb-[1.042vw]" value="Saved">
                  Saved
                </SelectItem>
                <SelectItem className="px-[1.563vw] " value="Pending">
                  Pending
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          {/* <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-lg border"
          /> */}
        </div>
        <Search />
      </div>

      <div>
        <InvoiceTable />
      </div>
    </div>
  );
}
