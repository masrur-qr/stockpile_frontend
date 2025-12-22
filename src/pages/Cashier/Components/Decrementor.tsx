import type { Dispatch, SetStateAction } from "react";
// ? Have some question how does it works 
interface DecrementorProps {
  SearchData: any[];
  setSearchData: Dispatch<SetStateAction<any[]>>;
  pr_id: string;
}

export default function Decrementor({ SearchData, setSearchData, pr_id }: DecrementorProps) {
  // ? this two use to get value from data or set it to default
  const item = SearchData.find(i => i.product_id === pr_id);
  const value = item?.amount || 1;

  // ? This func used to find product in list by it id get into amount field and update it
  const increment = () => {
    setSearchData(prev =>
      prev.map(i =>
        i.product_id === pr_id ? { ...i, amount: i.amount + 1 } : i
      )
    );
  };
  
  // ? This func used to find product in list by it id get into amount field and update it
  const decrement = () => {
    setSearchData(prev =>
      prev.map(i =>
        i.product_id === pr_id ? { ...i, amount: Math.max(1, i.amount - 1) } : i
      )
    );
  };

  return (
    <div className="container w-fit">
      <div className="w-fit flex border-[0.1vw] border-[#0085F9] rounded-[0.296vw]">
        <a onClick={decrement} className="no-underline w-[2.364vw] text-[1.182vw] h-[1.418vw] flex items-center justify-center cursor-pointer">-</a>
        <input type="text" value={value} readOnly className="w-[1.773vw] bg-[#0085f900] h-[1.418vw] text-center align-middle border-none text-[0.709vw]" />
        <a onClick={increment} className="no-underline w-[2.364vw] text-[1.182vw] h-[1.418vw] flex items-center justify-center cursor-pointer">+</a>
      </div>
    </div>
  );
}
