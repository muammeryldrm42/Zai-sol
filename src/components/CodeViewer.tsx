"use client";
import { useState, useEffect } from "react";
import { TemplateFileMeta } from "@/lib/templates";

interface Props {
  files: TemplateFileMeta[];
  slug: string;
}

export default function CodeViewer({ files, slug }: Props) {
  const [activeFile, setActiveFile] = useState(0);
  const [codes, setCodes] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    files.forEach((f) => {
      fetch(`/code/${slug}/${f.name}`)
        .then((r) => r.text())
        .then((text) => setCodes((prev) => ({ ...prev, [f.name]: text })));
    });
  }, [files, slug]);

  const currentFile = files[activeFile];
  const code = codes[currentFile.name] || "Loading...";
  const lines = code.split("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyAll = async () => {
    const all = files.map((f) => `// ===== ${f.name} =====\n\n${codes[f.name] || ""}`).join("\n\n");
    try { await navigator.clipboard.writeText(all); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#0d0d14] rounded-xl border border-[#1e1e2e] overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#0a0a10] border-b border-[#1e1e2e]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          {files.length > 1 && (
            <button onClick={handleCopyAll} className="text-xs text-zinc-500 hover:text-zinc-300 px-2.5 py-1.5 rounded-lg hover:bg-[#1e1e2e]">
              Copy All
            </button>
          )}
          <button onClick={handleCopy}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all ${
              copied ? "bg-green-500/10 text-green-400 border border-green-500/20"
                     : "text-zinc-400 hover:text-white bg-[#1e1e2e] hover:bg-[#2a2a3e] border border-[#2e2e4e]"
            }`}>
            {copied ? "✓ Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {/* File Tabs */}
      {files.length > 1 && (
        <div className="flex border-b border-[#1e1e2e] bg-[#0a0a10] overflow-x-auto">
          {files.map((file, i) => (
            <button key={file.name} onClick={() => setActiveFile(i)}
              className={`px-4 py-2.5 text-xs font-mono border-b-2 transition-colors whitespace-nowrap ${
                i === activeFile ? "border-cyan-400 text-cyan-400 bg-[#0d0d14]"
                                : "border-transparent text-zinc-500 hover:text-zinc-300"
              }`}>
              {file.name}
            </button>
          ))}
        </div>
      )}

      {/* Code */}
      <div className="flex-1 overflow-auto">
        <pre className="p-4 text-[13px] leading-[1.7] font-mono">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="flex hover:bg-[#1e1e2e]/30">
                <span className="inline-block w-12 text-right pr-4 text-zinc-700 select-none text-xs leading-[1.7] shrink-0">{i + 1}</span>
                <span className="flex-1 whitespace-pre-wrap break-all text-zinc-300">{line || " "}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#0a0a10] border-t border-[#1e1e2e] text-[11px] text-zinc-600 font-mono">
        <span>{currentFile.language.toUpperCase()}</span>
        <span>{lines.length} lines</span>
      </div>
    </div>
  );
}
