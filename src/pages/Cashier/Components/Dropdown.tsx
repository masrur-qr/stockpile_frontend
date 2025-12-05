import { useState } from "react";

export default function Dropdown() {
    const [value, setValue] = useState("");
    const [open, setOpen] = useState(false);

    const options = ["Apple", "Banana", "Cherry"];

    return (
        <div className="relative w-[200px]">
            <input
                className="border p-2 w-full"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onFocus={() => setOpen(true)}
            />

            {open && (
                <div className="absolute left-0 right-0 bg-white border mt-1 max-h-40 overflow-y-auto">
                    {options
                        .filter(op => op.toLowerCase().includes(value.toLowerCase()))
                        .map((op) => (
                            <div
                                key={op}
                                className="p-2 hover:bg-gray-200 cursor-pointer"
                                onClick={() => {
                                    setValue(op);
                                    setOpen(false);
                                }}
                            >
                                {op}
                            </div>
                        ))}
                </div>
            )}
        </div>
    );
}
