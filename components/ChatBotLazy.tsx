"use client";

import dynamic from "next/dynamic";

// Lazy-load the assistant so it never blocks first paint.
const ChatBot = dynamic(() => import("./ChatBot").then((m) => m.ChatBot), { ssr: false });

export function ChatBotLazy({ greeting, suggestions }: { greeting: string; suggestions: string[] }) {
  return <ChatBot greeting={greeting} suggestions={suggestions} />;
}
