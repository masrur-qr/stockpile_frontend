export default function SubmitButton({
  text,
  submitFunction,
  disabled,
}: {
  text: string;
  submitFunction?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={submitFunction}
      type="button"
      disabled={disabled}
      className="w-[22.917vw] h-[2.292vw] bg-transparent rounded-[0.26vw] border-[2px] border-[#47B841] text-[#47B841] text-[0.729vw] cursor-pointer hover:bg-[#47B841] hover:text-[#fff]"
    >
      {text}
    </button>
  );
}
