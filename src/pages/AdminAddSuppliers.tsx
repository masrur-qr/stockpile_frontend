import { useState } from "react";
import FormCardLayout from "../components/FormCardLayout/FormCardLayout";
import Input from "../components/Input/Input";
import SubmitButton from "../components/SubmitButton/SubmitButton";

export default function AdminAddSuppliers() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [color, setColor] = useState("");

  const handleAddSuplier = () => {
    const newSuplier = {
      Name: fullName,
      Color_code: color,
    };

    fetch("http://127.0.0.1:3232/add/supplier", {
      method: "POST",
      mode: "cors",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newSuplier),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Supplier added:", data);
      })
      .catch((error) => {
        console.error("Error adding supplier:", error);
      });
  };

  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <div className="flex items-center gap-[1.563vw] mb-[2.083vw]">
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Suppliers</h2>
        <div className="bg-[#0085F9] w-[0.521vw] h-[0.521vw] rounded-[100%]"></div>
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">
          Add New Supplier
        </h2>
      </div>

      <FormCardLayout title={"Suppliers Information"}>
        <div className="py-[2.083vw] px-[2.083vw] bg-[#fff] rounded-bl-[1.042vw] rounded-br-[1.042vw] flex items-start gap-[2.083vw]">
          <div>
            <span className="text-[#5F6073] text-[0.938vw] font-[600]">
              Choose Color label
            </span>
            <input
              value={color}
              onChange={(e) => setColor(e.target.value)}
              id="color"
              type="color"
              className="hidden opacity-[0]"
            />
            <div className="w-[11.458vw] h-[4.115vw] rounded-[0.521vw] border-dashed border-[#0085F9] flex items-center justify-center mt-[1.042vw]">
              <label
                htmlFor="color"
                className="text-[0.729vw] text-[#B3B3B3] cursor-pointer"
              >
                Click to choose color
              </label>
            </div>
          </div>
          <div>
            <Input
              value={fullName}
              setValue={setFullName}
              label={"Full Name *"}
              size={"large"}
            />
            <div className="flex items-center gap-[1.042vw] mt-[1.042vw]">
              <Input
                value={phone}
                setValue={setPhone}
                label={"Phone"}
                size={"small"}
                placeholder={"+992"}
              />
              <Input
                value={location}
                setValue={setLocation}
                label={"Location"}
                size={"small"}
              />
            </div>
            <div className="mt-[1.875vw]">
              <SubmitButton
                submitFunction={handleAddSuplier}
                text="Add Admin"
              />
            </div>
          </div>
        </div>
      </FormCardLayout>
    </div>
  );
}
