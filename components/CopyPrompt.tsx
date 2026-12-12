"use client";
import { useState } from "react";

export function CopyPrompt({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  const q = encodeURIComponent(text);
  return (
    <div className="flex flex-wrap gap-3 mt-3">
      <button type="button" className="cta" data-event="prompt_copy" onClick={() => navigator.clipboard.writeText(text).then(() => setDone(true))}>{done ? "Copied" : "Copy the prompt"}</button>
      <a className="btn" href={`https://claude.ai/new?q=${q}`} data-event="open_in_ai" data-label="claude">Open in Claude</a>
      <a className="btn" href={`https://chatgpt.com/?q=${q}`} data-event="open_in_ai" data-label="chatgpt">Open in ChatGPT</a>
    </div>
  );
}
