
import { X, LockKeyhole } from "lucide-react";
import { createPortal } from "react-dom";

function CommonPopup({
  title = "Message",
  message,
  buttonText = "OK",
  onButtonClick,
  onClose
}) {

  return createPortal(

    <div
      className="
        fixed
        inset-0
        z-[40]
        flex
        items-center
        justify-center
        bg-black/40
        p-4
      "
      onClick={onClose}
    >

      {/* POPUP CARD */}
      <div
        role="dialog"
        aria-modal="true"
        className="
          relative
          w-full
          max-w-md
          rounded-2xl
          bg-white
          p-7
          shadow-2xl
          animate-[popupShow_0.25s_ease-out]
        "
        onClick={(e) => e.stopPropagation()}
      >

        {/* CANCEL ICON */}
        <button
          type="button"
          onClick={onClose}
          title="Close Popup"
          className="
            absolute
            right-4
            top-4
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-full
            bg-gray-100
            text-gray-500
            transition-all
            duration-300
            hover:bg-red-100
            hover:text-red-600
            hover:rotate-90
          "
        >
          <X size={22} />
        </button>

        {/* LOCK ICON */}
        <div className="mb-4 flex justify-center">

          <div className="rounded-full bg-purple-100 p-4">

            <LockKeyhole
              size={30}
              className="text-purple-700"
            />

          </div>

        </div>

        {/* TITLE */}
        <h2 className="
          mb-3
          text-center
          text-xl
          font-bold
          text-gray-800
        ">
          {title}
        </h2>

        {/* MESSAGE */}
        <p className="
          mb-6
          text-center
          leading-6
          text-gray-600
        ">
          {message}
        </p>

        {/* LOGIN BUTTON */}
        <button
          type="button"
          onClick={onButtonClick}
          className="
            w-full
            rounded-lg
            bg-gradient-to-r
            from-[#16094A]
            via-[#351052]
            to-[#65102F]
            py-3
            font-semibold
            text-white
            shadow-md
            transition-all
            duration-300
            hover:opacity-90
            hover:shadow-lg
            active:scale-95
          "
        >
          {buttonText}
        </button>

      </div>

      {/* POPUP ANIMATION */}
      <style>
        {`
          @keyframes popupShow {
            from {
              opacity: 0;
              transform: scale(0.9);
            }

            to {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}
      </style>

    </div>,

    document.body

  );

}

export default CommonPopup;
