type DataItem = {
  id: string;
  content: string;
};

export default function UsersPermissions({
  permissions,
  setPermissions,
}: {
  permissions: DataItem[];
  setPermissions: React.Dispatch<React.SetStateAction<DataItem[]>>;
}) {
  const data: DataItem[] = [
    { id: "31231231231", content: "2334" },
    { id: "532423", content: "6323" },
    { id: "1242521", content: "8535" },
  ];

  // const [activeContent, setActiveContent] = useState<DataItem[]>([]);
  // console.log(activeContent);

  const handleActiveContent = (id: string) => {
    const element = data.find((el) => el.id === id);
    if (!element) return;

    const isExist = permissions.some((item) => item.id === element.id);

    if (!isExist) {
      setPermissions((prev) => [...prev, element]);
    } else {
      setPermissions((prev) => prev.filter((el) => el.id !== id));
    }
  };

  return (
    <div className="pt-[1.9vw] flex items-center flex-wrap gap-[0.521vw]">
      {data.map((item) => {
        const isActive = permissions.some((el) => el.id === item.id);
        return (
          <div
            key={item.id}
            onClick={() => handleActiveContent(item.id)}
            className={`w-[3.802vw] h-[2.292vw] flex items-center justify-center cursor-pointer text-[0.729vw] rounded-[0.26vw] border-[1.5px] border-[#0085F9] transition-colors duration-200 ${
              isActive ? "bg-[#0085F9] text-[#fff]" : "bg-white text-[#B3B3B3]"
            }`}
          >
            <span>{item.content}</span>
          </div>
        );
      })}
    </div>
  );
}
