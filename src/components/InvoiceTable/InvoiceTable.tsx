import { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table";
import { Link } from "react-router";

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
      return (
        <div
          className={`px-2 py-1 flex items-center gap-[0.521vw] rounded text-sm`}
        >
          <div
            className={`w-[0.521vw] h-[0.521vw] rounded-[100%] ${
              val == "pending" ? "bg-[#0085F9]" : "bg-[#47B841]"
            }`}
          ></div>
          <p>{val}</p>
        </div>
      );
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
export default function InvoiceTable({ data = sampleInvoices }: { data?: Invoice[] }) {
  const [rowData] = useState(() => data);
  const columns = useMemo(() => columnsDef, []);
  const table = useReactTable({
    data: rowData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="mt-[50px] bg-[#F3F4FF] rounded shadow-sm rounded-[0.729vw] overflow-auto">
      <table className="min-w-full divide bg-[white] px-[1.563vw] py-[2.083vw] rounded-[0.729vw] drop-shadow-md">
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
            <tr key={row.id} className="hover:bg-[#d8e4d7] cursor-pointer">
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="px-4 font-[500] pt-[1.042vw] pb-[0.521vw] text-sm text-[#5F6073] border-b-2 border-[#B5BDC3]"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>

        <Link
          className="py-[0.703vw] px-[1.042vw] text-[white] bg-[#47B841] rounded-[0.625vw] inline-block mt-[3.125vw] no-underline"
          to={"/admin/add/invoice"}
        >
          Create Invoice
        </Link>
      </table>
    </div>
  );
}