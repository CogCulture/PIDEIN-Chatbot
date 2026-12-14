"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import ChatWindow from "./ChatWindow";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Lock body scroll when in fullscreen
  useEffect(() => {
    if (isOpen && !isMinimized && isFullScreen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, isMinimized, isFullScreen]);

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(false);
    setIsFullScreen(false);
  };

  const handleMinimize = () => {
    setIsMinimized(true);
    setIsOpen(false);
  };

  const handleToggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end gap-3">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={
              isFullScreen
                ? "fixed inset-0 z-[9999] bg-white/60 backdrop-blur-xl overflow-hidden"
                : "fixed inset-0 md:inset-auto md:bottom-24 md:right-5 z-[9999] bg-white/60 backdrop-blur-xl md:w-[430px] md:h-[700px] md:max-h-[calc(100vh-120px)] md:rounded-2xl md:border md:border-gray-200/80 md:shadow-2xl overflow-hidden"
            }
          >
            <ChatWindow
              onClose={handleClose}
              onMinimize={handleMinimize}
              isFullScreen={isFullScreen}
              onToggleFullScreen={handleToggleFullScreen}
            />
          </motion.div>
        )}
      </AnimatePresence>



      {/* FAB Container with Label */}
      <div className="flex items-center gap-3">
        {/* Persistent Label */}
        {!isOpen && !isMinimized && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-white border border-gray-200 text-gray-800 px-4 py-2.5 rounded-xl text-sm font-medium shadow-xl pointer-events-none backdrop-blur-sm"
          >
            Chat with ARC &rarr;
          </motion.div>
        )}

        {/* FAB Toggle Button */}
        <motion.button
          onClick={isOpen ? handleClose : handleOpen}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0041C0] to-[#002F6C] shadow-xl flex items-center justify-center text-white hover:opacity-90 transition-opacity"
          aria-label={isOpen ? "Close chat" : "Open chat with ARC"}
          title={isOpen ? "Close chat" : "Chat with ARC"}
        >
          {/* Static accent notification dot — only when closed */}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#00B8D4] border-2 border-white" />
          )}

          <motion.div
            initial={false}
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
          </motion.div>
        </motion.button>
      </div>
    </div>
  );
}
