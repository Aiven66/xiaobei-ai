"use client";

import { useMemo } from "react";
import type { ReactNode } from "react";
import { List } from "lucide-react";

type Block =
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string; id: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; text: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "hr" };

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(
        <strong key={key++} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`")) {
      nodes.push(
        <code key={key++} className="mono rounded bg-line/[0.07] px-1.5 py-0.5 text-[0.9em] text-ink">
          {token.slice(1, -1)}
        </code>,
      );
    } else {
      const m = token.match(/\[([^\]]+)\]\(([^)]+)\)/);
      if (m) {
        nodes.push(
          <a
            key={key++}
            href={m[2]}
            target="_blank"
            rel="noreferrer"
            className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            {m[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function splitRow(line: string) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

function parse(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  let h2 = 0;
  let h3 = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i += 1;
      continue;
    }

    if (line.startsWith("~~~")) {
      const buf: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("~~~")) {
        buf.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push({ type: "code", text: buf.join("\n").trimEnd() });
      continue;
    }

    if (line.startsWith("# ")) {
      h2 += 1;
      h3 = 0;
      blocks.push({ type: "h2", text: line.slice(2), id: `sec-${h2}` });
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      h2 += 1;
      h3 = 0;
      blocks.push({ type: "h2", text: line.slice(3), id: `sec-${h2}` });
      i += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      h3 += 1;
      blocks.push({ type: "h3", text: line.slice(4), id: `sec-${h2}-${h3}` });
      i += 1;
      continue;
    }

    if (line === "---") {
      blocks.push({ type: "hr" });
      i += 1;
      continue;
    }

    if (line.startsWith("> ")) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        buf.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push({ type: "quote", text: buf.join(" ") });
      continue;
    }

    if (line.startsWith("|") && lines[i + 1]?.trim().match(/^\|?[\s:-]+\|/)) {
      const head = splitRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: "table", head, rows });
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    const buf: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("~~~") &&
      !lines[i].trim().startsWith("> ") &&
      !lines[i].trim().startsWith("|") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      lines[i].trim() !== "---"
    ) {
      buf.push(lines[i].trim());
      i += 1;
    }
    if (buf.length === 0) {
      buf.push(line);
      i += 1;
    }
    blocks.push({ type: "p", text: buf.join(" ") });
  }

  return blocks;
}

export function LessonContent({ content, tocLabel = "本课目录" }: { content: string; tocLabel?: string }) {
  const blocks = useMemo(() => parse(content), [content]);
  const toc = blocks.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");

  return (
    <div>
      {toc.length > 1 && (
        <nav className="mb-10 rounded-lg border border-line/[0.09] bg-panel/40 p-5">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/50">
            <List size={11} className="text-accent" />
            {tocLabel}
          </p>
          <ol className="mt-3 grid gap-1.5 sm:grid-cols-2">
            {toc.map((h, idx) => (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  className="group flex items-baseline gap-2 text-[12.5px] text-muted/75 transition-colors hover:text-accent"
                >
                  <span className="mono text-[9.5px] text-accent/70">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="border-b border-transparent pb-0.5 group-hover:border-accent/30">{h.text}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div>
        {blocks.map((block, idx) => {
          switch (block.type) {
            case "h2":
              return (
                <h2
                  key={idx}
                  id={block.id}
                  className="mt-11 scroll-mt-28 border-t border-line/[0.07] pt-7 font-display text-[22px] leading-[1.3] tracking-tight first:mt-0 first:border-0 first:pt-0 sm:text-[26px]"
                >
                  {block.text}
                </h2>
              );
            case "h3":
              return (
                <h3
                  key={idx}
                  id={block.id}
                  className="mt-7 scroll-mt-28 text-[16px] font-semibold leading-snug text-ink sm:text-[17px]"
                >
                  {block.text}
                </h3>
              );
            case "p":
              return (
                <p key={idx} className="mt-4 text-[14.5px] leading-[1.95] text-muted/85 sm:text-[15px]">
                  {renderInline(block.text)}
                </p>
              );
            case "ul":
              return (
                <ul key={idx} className="mt-4 space-y-2 pl-5">
                  {block.items.map((item, j) => (
                    <li
                      key={j}
                      className="list-disc text-[14px] leading-[1.9] text-muted/85 marker:text-accent/60 sm:text-[14.5px]"
                    >
                      {renderInline(item)}
                    </li>
                  ))}
                </ul>
              );
            case "ol":
              return (
                <ol key={idx} className="mt-4 space-y-2 pl-5">
                  {block.items.map((item, j) => (
                    <li
                      key={j}
                      className="list-decimal text-[14px] leading-[1.9] text-muted/85 marker:text-[11px] marker:text-accent/70 sm:text-[14.5px]"
                    >
                      {renderInline(item)}
                    </li>
                  ))}
                </ol>
              );
            case "quote":
              return (
                <blockquote
                  key={idx}
                  className="mt-5 rounded-r-lg border-l-2 border-accent/55 bg-accent/[0.045] px-4 py-3.5 text-[14px] leading-[1.9] text-ink/85 sm:text-[14.5px]"
                >
                  {renderInline(block.text)}
                </blockquote>
              );
            case "code":
              return (
                <pre
                  key={idx}
                  className="mono mt-4 overflow-x-auto whitespace-pre-wrap rounded-lg border border-line/[0.1] bg-panel/70 p-4 text-[12px] leading-[1.75] text-ink/80"
                >
                  {block.text}
                </pre>
              );
            case "table":
              return (
                <div key={idx} className="mt-5 overflow-x-auto rounded-lg border border-line/[0.1]">
                  <table className="w-full min-w-[520px] border-collapse text-left">
                    <thead>
                      <tr className="bg-line/[0.04]">
                        {block.head.map((h, j) => (
                          <th
                            key={j}
                            className="border-b border-line/[0.1] px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted/70"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, r) => (
                        <tr key={r} className="border-b border-line/[0.06] last:border-0">
                          {row.map((cell, c) => (
                            <td key={c} className="px-3.5 py-2.5 text-[13px] leading-relaxed text-muted/85">
                              {renderInline(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            case "hr":
              return <div key={idx} className="hairline my-8" />;
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}
