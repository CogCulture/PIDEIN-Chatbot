import { X, Minus, Maximize2, Minimize2 } from "lucide-react";
import { Logo } from "./Logo";

interface ChatHeaderProps {
  onClose: () => void;
  onMinimize: () => void;
  isFullScreen: boolean;
  onToggleFullScreen: () => void;
}

export default function ChatHeader({
  onClose,
  onMinimize,
  isFullScreen,
  onToggleFullScreen,
}: ChatHeaderProps) {
  return (
    <div className="bg-white/80 backdrop-blur-md border-b border-gray-200/70 px-4 py-3 flex-shrink-0">
      <div className="max-w-3xl mx-auto flex items-center justify-between w-full">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center bg-white border border-gray-200 backdrop-blur-sm rounded-xl px-2.5 py-2.5 shadow-sm w-10 h-10">
            <Logo className="text-[#0041C0]" />
            {/* Online indicator */}
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white" />
          </div>
          <div>
            <p className="text-gray-900 font-bold text-[13px] leading-tight tracking-normal font-heading">ARC</p>
            <p className="text-gray-500 text-[9px] tracking-normal font-medium">PIDEIN Solutions Assistant</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onToggleFullScreen}
            className="w-7 h-7 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-gray-600 transition-colors"
            title={isFullScreen ? "Exit Full Screen" : "Full Screen"}
            aria-label="Toggle Full Screen"
          >
            {isFullScreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
          <button
            onClick={onMinimize}
            className="w-7 h-7 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-gray-600 transition-colors"
            aria-label="Minimize"
          >
            <Minus size={14} />
          </button>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-black/5 hover:bg-[#00B8D4] hover:text-white flex items-center justify-center text-gray-600 transition-colors"
            aria-label="Close"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
