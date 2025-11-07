export default function SubmitButton({
  text,
  submitFunction,
}: {
  text: string;
  submitFunction?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      onClick={submitFunction}
      type="button"
      className="w-[22.917vw] h-[2.292vw] bg-transparent rounded-[0.26vw] border-[2px] border-[#47B841] text-[#47B841] text-[0.729vw] cursor-pointer hover:bg-[#47B841] hover:text-[#fff]"
    >
      {text}
    </button>
  );
}
