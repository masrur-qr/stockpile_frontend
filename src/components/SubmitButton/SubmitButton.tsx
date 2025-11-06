export default function SubmitButton({ text }: { text: string }) {
  return (
    <button
      type="button"
      className="w-[22.917vw] h-[2.292vw] bg-transparent rounded-[0.26vw] border-[2px] border-[#47B841] text-[#47B841] cursor-pointer hover:bg-[#47B841] hover:text-[#fff]"
    >
      {text}
    </button>
  );
}
