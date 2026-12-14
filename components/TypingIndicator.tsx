export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 mb-5">
      {/* Avatar */}
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#002F6C] to-[#0041C0] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
        A
      </div>
      {/* Dots */}
      <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-2 h-2 bg-[#0041C0] rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.8s" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
