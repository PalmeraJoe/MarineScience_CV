import type { ReactNode } from "react";

/** Minimal read-only markdown renderer for thesis sections. */

function inlineFormat(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(
      /`([^`]+)`/g,
      '<code class="rounded bg-white/10 px-1 py-0.5 text-ocean-300">$1</code>'
    );
}

export default function SimpleMarkdown({ content }: { content: string }) {
  const lines = content.split("\n");
  const nodes: ReactNode[] = [];
  let listBuffer: string[] = [];
  let key = 0;

  const flushList = () => {
    if (listBuffer.length === 0) return;
    nodes.push(
      <ul key={`ul-${key++}`} className="my-3 list-disc space-y-1 pl-5 text-slate-300">
        {listBuffer.map((item, i) => (
          <li
            key={i}
            dangerouslySetInnerHTML={{ __html: inlineFormat(item) }}
          />
        ))}
      </ul>
    );
    listBuffer = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      listBuffer.push(trimmed.slice(2));
      continue;
    }

    flushList();

    if (!trimmed) {
      nodes.push(<div key={`sp-${key++}`} className="h-2" />);
      continue;
    }

    if (trimmed.startsWith("#### ")) {
      nodes.push(
        <h4
          key={`h4-${key++}`}
          className="mt-4 font-display text-base font-semibold text-ocean-300"
          dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(5)) }}
        />
      );
      continue;
    }

    if (trimmed.startsWith("### ")) {
      nodes.push(
        <h3
          key={`h3-${key++}`}
          className="mt-5 font-display text-lg font-semibold text-white"
          dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(4)) }}
        />
      );
      continue;
    }

    if (trimmed.startsWith("## ")) {
      nodes.push(
        <h2
          key={`h2-${key++}`}
          className="mt-6 font-display text-xl font-semibold text-ocean-200"
          dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(3)) }}
        />
      );
      continue;
    }

    if (trimmed.startsWith("# ")) {
      nodes.push(
        <h1
          key={`h1-${key++}`}
          className="font-display text-2xl font-semibold text-white md:text-3xl"
          dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(2)) }}
        />
      );
      continue;
    }

    if (trimmed.startsWith("|")) continue;

    nodes.push(
      <p
        key={`p-${key++}`}
        className="text-sm leading-relaxed text-slate-300 md:text-base"
        dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed) }}
      />
    );
  }

  flushList();

  return <article className="thesis-markdown">{nodes}</article>;
}
