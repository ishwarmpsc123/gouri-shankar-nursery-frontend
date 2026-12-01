
import { X, LockKeyhole } from "lucide-react";

function CommonPopup({ 
  title = "Message",
  message,
  buttonText = "OK",
  onButtonClick,
  onClose
}) {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-red-600"
        >
          <X size={22} />
        </button>

        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-purple-100 p-4">
            <LockKeyhole size={30} className="text-purple-700" />
          </div>
        </div>

        <h2 className="mb-3 text-center text-xl font-bold text-gray-800">
          {title}
        </h2>

        <p className="mb-6 text-center text-gray-600">
          {message}
        </p>

        <button
          onClick={onButtonClick}
          className="w-full rounded-lg bg-gradient-to-r from-[#16094A] via-[#351052] to-[#65102F] py-3 font-semibold text-white hover:opacity-90"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}

export default CommonPopup;
