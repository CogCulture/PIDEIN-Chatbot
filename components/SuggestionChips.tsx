import { MessageSquare } from "lucide-react";

interface SuggestionChipsProps {
  suggestions: { label: string; prompt: string }[];
  onSelect: (prompt: string) => void;
  isFullScreen?: boolean;
}

export default function SuggestionChips({
  suggestions,
  onSelect,
  isFullScreen = true,
}: SuggestionChipsProps) {
  return (
    <div className="flex flex-col gap-3 py-1 w-full">
      <style dangerouslySetInnerHTML={{ __html: `
        .pidein-chip {
          width: 100%;
          text-align: left;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 18px;
          background: #ffffff;
          cursor: pointer;
          border: 1px solid #DCE2E9;
          border-radius: 14px;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.05);
          outline: none;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .pidein-chip:hover {
          background: #F3F5F8;
          border-color: rgba(0, 65, 192, 0.4);
          box-shadow: 0 4px 12px 0 rgba(0, 65, 192, 0.05), 0 2px 4px 0 rgba(0, 0, 0, 0.02);
          transform: translateY(-1px);
        }

        .pidein-chip:active {
          transform: translateY(0) scale(0.99);
        }

        .pidein-chip .chip-icon {
          flex-shrink: 0;
          color: #0041C0;
          opacity: 0.7;
          transition: opacity 0.15s ease;
        }

        .pidein-chip:hover .chip-icon {
          opacity: 1;
        }

        .pidein-chip .chip-text {
          font-size: 14px;
          font-weight: 450;
          color: #262C34;
          line-height: 1.4;
          transition: color 0.15s ease;
        }

        .pidein-chip:hover .chip-text {
          color: #10151C;
        }
      `}} />

      {suggestions.map((chip) => (
        <button
          key={chip.label}
          onClick={() => onSelect(chip.prompt)}
          className="pidein-chip"
        >
          <MessageSquare size={14} className="chip-icon" />
          <span className="chip-text">{chip.label}</span>
        </button>
      ))}
    </div>
  );
}
