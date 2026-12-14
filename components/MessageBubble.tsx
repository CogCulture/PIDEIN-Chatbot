"use client";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Message } from "@/hooks/useChat";
import { ArrowRight } from "lucide-react";

interface MessageBubbleProps {
  message: Message;
}

// Guards against fabricated / placeholder URLs (e.g. the model echoing
// "https://..." from the prompt examples) ever becoming a clickable link.
function isSafeUrl(u?: string): boolean {
  if (!u) return false;
  try {
    const parsed = new URL(u);
    if (parsed.protocol === "mailto:" || parsed.protocol === "tel:") return true;
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
    const host = parsed.hostname;
    // Reject placeholder hosts like "..." or anything without a real TLD dot.
    if (!host.includes(".") || host.includes("..") || host.startsWith(".") || host.endsWith(".")) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  const processedContent = message.content.replace(/\(action:([^)]+)\)/g, '(https://cta-redirect.internal?url=$1)');

  return (
    <div className={`flex items-start gap-3 mb-5 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold shadow-sm ${
          isUser
            ? "bg-[#0041C0] text-white"
            : "bg-gradient-to-br from-[#002F6C] to-[#0041C0] text-white"
        }`}
      >
        {isUser ? "U" : "A"}
      </div>

      {/* Bubble Container */}
      <div className={`flex flex-col gap-2 max-w-[85%] ${isUser ? "items-end" : "items-start"}`}>
        {/* Main Bubble */}
        <div
          className={`px-4 py-3 rounded-xl text-[15px] leading-relaxed shadow-sm ${
            isUser
              ? "bg-[#0041C0] text-white"
              : "bg-white/85 backdrop-blur-sm text-gray-800 border border-gray-200/80 shadow-md"
          }`}
        >
          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                a: ({ href, children }) => {
                  const isAction = href?.includes("cta-redirect.internal");
                  let url = href || "";

                  if (isAction) {
                    const match = href?.match(/url=([^&]+)/);
                    url = match ? decodeURIComponent(match[1]) : url;
                  }

                  // Resolve relative paths against industry.panasonic.eu before validating.
                  if (url && url.startsWith("/")) {
                    url = `https://industry.panasonic.eu${url}`;
                  }

                  // If the URL is fabricated/placeholder/invalid, don't render a
                  // clickable link — show the label as plain text instead so the
                  // user is never sent to a broken site.
                  if (!isSafeUrl(url)) {
                    return <span>{children}</span>;
                  }

                  if (isAction) {
                    return (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0041C0]/10 border border-[#0041C0]/30 text-[#0041C0] font-semibold text-xs rounded-full hover:bg-[#0041C0] hover:text-white transition-all duration-200 shadow-sm mx-1 my-0.5"
                      >
                        {children}
                        <ArrowRight size={12} />
                      </a>
                    );
                  }

                  return (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0041C0] underline hover:text-[#002F6C] font-medium transition-colors"
                    >
                      {children}
                    </a>
                  );
                },
                p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
                ul: ({ children }) => <ul className="list-disc pl-5 mb-3 space-y-1.5">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal pl-5 mb-3 space-y-1.5">{children}</ol>,
                strong: ({ children }) => <strong className="font-semibold text-[#0041C0]">{children}</strong>,
              }}
            >
              {processedContent}
            </ReactMarkdown>
          )}

          {/* Timestamp */}
          <p className={`text-[10px] mt-2 opacity-40 ${isUser ? "text-white" : "text-gray-600"}`}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>
      </div>
    </div>
  );
}
