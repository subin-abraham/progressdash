import React from "react";
import { Toast } from "@/hooks/useToast";
import clsx from "clsx";

interface Props {
    toasts: Toast[];
}

const ToastContainer: React.FC<Props> = ({ toasts }) => {
    return (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 z-50 flex flex-col gap-3">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={clsx(
                        "px-4 py-3 rounded-lg shadow-lg text-white font-medium transform transition-all duration-300 scale-95 opacity-0 animate-toast-in",
                        toast.type === "success" ? "bg-green-500" : "bg-red-500"
                    )}
                >
                    {toast.message}
                </div>
            ))}
            <style jsx>{`
        @keyframes toast-in {
          0% {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-toast-in {
          animation: toast-in 0.3s forwards;
        }
      `}</style>
        </div>
    );
};

export default ToastContainer;
