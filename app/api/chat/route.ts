import { NextRequest, NextResponse } from "next/server";
import { generateReply } from "@/lib/staticResponder";

// Fully static chat endpoint: no LLM, no embeddings, no database. The reply
// is generated locally by lib/staticResponder.ts from hardcoded PIDEIN facts,
// then streamed back in small chunks purely to preserve the existing
// "typing" UX in the frontend (hooks/useChat.ts reads this as a text stream).
function encodeChunks(text: string): string[] {
  // Split on whitespace boundaries, keeping the separators, so words stream
  // in naturally instead of one character at a time.
  return text.match(/\S+\s*/g) || [text];
}

export async function POST(req: NextRequest) {
  try {
    const { messages, userName } = await req.json();

    const latestUserMessage = messages?.[messages.length - 1]?.content || "";
    const replyText = generateReply(latestUserMessage, userName);
    const chunks = encodeChunks(replyText);

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        for (const chunk of chunks) {
          controller.enqueue(encoder.encode(chunk));
          await new Promise((resolve) => setTimeout(resolve, 18));
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
