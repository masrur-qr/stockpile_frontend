import { useState } from "react";
import FormCardLayout from "../components/FormCardLayout/FormCardLayout";
import Input from "../components/Input/Input";
import SubmitButton from "../components/SubmitButton/SubmitButton";
import UsersPermissions from "../components/UsersPermissions/UsersPermissions";

type DataItem = {
  id: string;
  content: string;
};

export default function AdminAddCashier() {
  const [color, setColor] = useState("");
  const [fullName, setFullName] = useState("");
  const [login, setLogin] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [activeContent, setActiveContent] = useState<DataItem[]>([]);

  const handleAddCashier = () => {
    const newCashier = {
      color,
      fullName,
      login,
      phone,
      password,
      permissions: activeContent,
    };

    console.log(newCashier);
  };

  return (
    <div className="flex-2 h-[100vh] bg-[#F3F4FF] px-[3.125vw] py-[2.604vw]">
      <div className="flex items-center gap-[1.563vw] mb-[2.083vw]">
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Users</h2>
        <div className="bg-[#0085F9] w-[0.521vw] h-[0.521vw] rounded-[100%]"></div>
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Cashiers</h2>
        <div className="bg-[#0085F9] w-[0.521vw] h-[0.521vw] rounded-[100%]"></div>
        <h2 className="text-[#0085F9] text-[1.354vw] font-bold">Add Cashier</h2>
      </div>
      <FormCardLayout title={"Cashier Information"}>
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
            <div className="mb-[1.875vw]">
              <Input
                label={"Full Name *"}
                size={"large"}
                value={fullName}
                setValue={setFullName}
              />
            </div>
            <div className="mb-[1.875vw]">
              <Input
                setValue={setLogin}
                value={login}
                label={"Login *"}
                size={"large"}
              />
            </div>
            <div className="mb-[1.875vw]">
              <Input
                setValue={setPhone}
                value={phone}
                label={"Phone *"}
                size={"large"}
                placeholder="+992"
              />
            </div>
            <div className="mb-[1.875vw]">
              <Input
                setValue={setPassword}
                value={password}
                label={"Password *"}
                size={"large"}
              />
            </div>
            <div className="mb-[1.875vw]">
              <label
                className="text-[#5F6073] font-[600] text-[0.938vw]"
                htmlFor=""
              >
                Choose permissions
              </label>
              <UsersPermissions
                permissions={activeContent}
                setPermissions={setActiveContent}
              />
            </div>
            <div>
              <SubmitButton
                submitFunction={handleAddCashier}
                text="Add Cashier"
              />
            </div>
          </div>
        </div>
      </FormCardLayout>
    </div>
  );
}
