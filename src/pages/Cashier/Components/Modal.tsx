import success_icon from "../../../../public/cashier-images/successmodal.svg"
import error_icon from "../../../../public/cashier-images/errormodal.svg"
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

export default function Modal(
    {
        Text,
        Type,
        Id,
        setShowModel
    }:
        {
            Text?: String;
            Type?: String;
            Id?: number;
            setShowModel: React.Dispatch<React.SetStateAction<{
                id: number;
                type: string;
                text: string;
                visible: boolean;
            }[]>>;
        }
) {

    const [showModal, setShowModal] = useState(Boolean);
    const [showModalId, setShowModalId] = useState<number>(0);


    useEffect(() => {
        setShowModal(true); // show immediately

        const timer1 = setTimeout(() => {
            setShowModal(false)
            setShowModalId(Id ?? 0)
            // setTimeout(() => {
            //     setShowModel(prev => prev.filter(m => m.id !== Id));
            // }, 3500);

        }, 2400);

        return () => {
            clearTimeout(timer1);
        };
    }, []);


    return (
        <div className={`absolute top-[1.773vw] left-[-30%] z-[12] ${showModalId == Id ? "modal_animation_hide" : ""} ${showModal ? "modal_animation_show" : "w"}`}>
            {
                Type == "Success" ?
                    <div className="w-[23.227vw] bg-[#47B841] flex justify-between items-center px-[1.182vw] py-[0.591vw] rounded-[0.414vw]">
                        <p className="text-[0.709vw] font-[500] text-[#FFFFFF]">{Text}</p>
                        <img src={success_icon} alt="" className="h-[1.891vw]" />
                    </div>
                    :
                    <div className="w-[23.227vw]  flex justify-between items-center px-[1.182vw] py-[0.591vw] rounded-[0.414vw] bg-[#D43E20]">
                        <p className="text-[0.709vw] font-[500] text-[#FFFFFF]">{Text}</p>
                        <img src={error_icon} alt="" className="h-[1.891vw]" />
                    </div>
            }
        </div>

    );
}
