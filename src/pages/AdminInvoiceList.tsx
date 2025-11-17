import Search from "../components/Search/Search";
import React, { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table";

interface Invoice {
  title: string;
  supplier: string;
  status: "pending" | "saved";
  date: Date;
  total: number;
}

const sampleInvoices: Invoice[] = [
  {
    title: "Invoice #001",
    supplier: "Tech Supplies Inc",
    status: "pending",
    date: new Date("2024-01-15"),
    total: 1250.5,
  },
  {
    title: "Invoice #002",
    supplier: "Office Materials Ltd",
    status: "saved",
    date: new Date("2024-01-18"),
    total: 890.75,
  },
  {
    title: "Invoice #003",
    supplier: "Industrial Parts Co",
    status: "pending",
    date: new Date("2024-01-20"),
    total: 3450.0,
  },
];

const columnsDef: ColumnDef<Invoice>[] = [
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "supplier",
    header: "Supplier",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: (info) => {
      const val = info.getValue() as Invoice["status"];
      // const bg =
      //   val === "pending"
      //     ? "bg-[yellow] text-[black]"
      //     : "bg-[green] text-[white]";
      // return <span className={`px-2 py-1 rounded text-sm ${bg}`}>{val}</span>;
      return <span className={`px-2 py-1 rounded text-sm`}>{val}</span>;
    },
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: (info) => {
      const d = info.getValue() as Date;
      return <span>{new Date(d).toLocaleDateString()}</span>;
    },
  },
  {
    accessorKey: "total",
    header: "Total",
    cell: (info) => {
      const n = info.getValue() as number;
      return (
        <span>
          {n.toLocaleString(undefined, { style: "currency", currency: "USD" })}
        </span>
      );
    },
    enableSorting: true,
  },
];
function InvoiceTable({ data = sampleInvoices }: { data?: Invoice[] }) {
  const [rowData] = useState(() => data);
  const columns = useMemo(() => columnsDef, []);
  const table = useReactTable({
    data: rowData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="mt-4 bg-[#fff] rounded shadow-sm p-[1.563vw] rounded-[0.729vw] overflow-auto">
      <table className="min-w-full divide">
        <thead className="bg-gray-50">
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((header) => (
                <th
                  key={header.id}
                  colSpan={header.colSpan}
                  className="text-left px-4 py-2 text-[0.729vw] font-[700] text-[#5F6073] border-b-2 border-[#B5BDC3] pb-[0.521vw]"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody className="divide-y">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-[gray]">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 font-[500] pt-[1.042vw] pb-[0.521vw] text-sm text-[#5F6073] border-b-2 border-[#B5BDC3]">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminInvoiceList() {
  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <div className="flex items-center gap-[1.563vw] mb-[2.083vw]">
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Invoices</h2>
        {/* <div className="bg-[#0085F9] w-[0.521vw] h-[0.521vw] rounded-[100%]"></div>
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Admin</h2> */}
      </div>

      <div className="flex items-center justify-end">
        <Search />
      </div>

      <div>
        <InvoiceTable />
      </div>
    </div>
  );
}
