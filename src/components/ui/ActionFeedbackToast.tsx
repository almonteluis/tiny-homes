import { useState, useEffect } from "react";
import { Check, Flame, X } from "lucide-react";

interface ActionFeedbackToastProps {
  message: string;
  subMessage?: string;
  type?: "success" | "progress";
  onClose: () => void;
}

export function ActionFeedbackToast({
  message,
  subMessage,
  type = "progress",
  onClose,
}: ActionFeedbackToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Auto-hide
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!isVisible) return null;

  const bgColor = type === "success" ? "bg-green-600" : "bg-blue-600";
  const icon = type === "success" ? <Check size={20} /> : <Flame size={20} />;

  return (
    <div className="fixed top-24 right-6 z-50 animate-in slide-in-from-right">
      <div
        className={`${bgColor} text-white rounded-xl shadow-lg p-4 flex items-center gap-4 max-w-sm`}
      >
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
          {icon}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-sm">{message}</h4>
          {subMessage && <p className="text-xs text-white/80">{subMessage}</p>}
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-white/60 hover:text-white"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
