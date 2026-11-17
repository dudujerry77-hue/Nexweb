'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

// Splits a code string into plain/string/comment segments with one
// regex pass, so real strings and comments can be colored distinctly
// instead of the whole block being one flat color. Deliberately simple
// (no per-language grammar, no keyword list) — this only needs to look
// like real code at a glance across the handful of languages this site's
// examples actually use (bash/curl, JavaScript, Python), not to be a
// correct tokenizer for any of them.
const TOKEN_RE = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|#.*$|\/\/.*$)/gm;

type Token = { text: string; kind: 'plain' | 'string' | 'comment' };

function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let lastIndex = 0;
  for (const match of code.matchAll(TOKEN_RE)) {
    const index = match.index ?? 0;
    if (index > lastIndex) tokens.push({ text: code.slice(lastIndex, index), kind: 'plain' });
    const matched = match[0];
    tokens.push({ text: matched, kind: matched.startsWith('#') || matched.startsWith('//') ? 'comment' : 'string' });
    lastIndex = index + matched.length;
  }
  if (lastIndex < code.length) tokens.push({ text: code.slice(lastIndex), kind: 'plain' });
  return tokens;
}

const TOKEN_CLASS: Record<Token['kind'], string> = {
  plain: 'text-slate-100',
  string: 'text-emerald-300',
  comment: 'text-slate-400 italic',
};

/**
 * Renders a real, copy-pasteable code snippet or terminal transcript.
 * Deliberately no syntax-highlighting library (this is a small
 * documentation site, not an app) — a lightweight regex pass colors
 * strings/comments distinctly, with a clean neutral base instead of the
 * whole block being one flat color, plus a real working copy button.
 */
export function CodeBlock({ caption, language, code }: { caption?: string; language?: string; code: string }) {
  const [copied, setCopied] = useState(false);
  const tokens = tokenize(code);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard access can be blocked (permissions, insecure context) —
      // the code is already fully selectable on screen, so this is
      // non-fatal; the button just won't visually confirm.
    }
  }

  return (
    <div>
      {caption && <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[rgb(var(--ink)_/_55%)]">{caption}</p>}
      <div className="overflow-hidden rounded-xl border border-[rgb(var(--border))]">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-ink-950 px-4 py-2">
          <div className="flex min-w-0 items-center gap-2.5">
            {/* Traffic-light window dots — purely decorative, marks this as a terminal/editor chrome */}
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" aria-hidden="true" />
            </div>
            {language && (
              <span className="shrink-0 rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white/80">
                {language}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={copy}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 px-2 py-1 text-[11px] font-medium text-white/70 transition hover:border-white/25 hover:text-white"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        {/*
          Small screens: wrap (whitespace-pre-wrap + break-words) so a long
          line never forces horizontal scrolling on a phone. sm and up:
          revert to the normal code-block behavior (no wrap, horizontal
          scroll for a genuinely long line) — wrapping real code on a wide
          screen makes indentation harder to read for no reason.
        */}
        <pre className="overflow-x-auto whitespace-pre-wrap break-words bg-ink-950 p-4 text-xs leading-relaxed sm:whitespace-pre sm:break-normal">
          <code>
            {tokens.map((token, i) => (
              <span key={i} className={TOKEN_CLASS[token.kind]}>
                {token.text}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
