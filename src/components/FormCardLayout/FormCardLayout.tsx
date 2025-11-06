import type { ReactNode } from "react";

export default function FormCardLayout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <form className="rounded-[1.042vw]">
      <h4 className="text-[1.146vw] font-[600] bg-[#0085F9] text-[#fff] py-[0.807vw] px-[2.083vw] rounded-tl-[1.042vw] rounded-tr-[1.042vw]">
        {title}
      </h4>
      {children}
    </form>
  );
}
