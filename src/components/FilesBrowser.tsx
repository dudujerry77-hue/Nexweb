'use client';

import { Download, Folder } from 'lucide-react';
import { folders, type FileFolder, type FolderFile } from '@/content/files';
import { downloadBlob, makeZip } from '@/lib/zip';

function mimeFor(path: string): string {
  if (path.endsWith('.html')) return 'text/html';
  if (path.endsWith('.js')) return 'text/javascript';
  return 'text/plain';
}

function downloadFolder(folder: FileFolder) {
  const zip = makeZip(folder.files.map((f) => ({ path: `${folder.id}/${f.path}`, content: f.content })));
  downloadBlob(`${folder.id}.zip`, zip, 'application/zip');
}

function downloadFile(file: FolderFile) {
  downloadBlob(file.path.split('/').pop() ?? file.path, file.content, mimeFor(file.path));
}

function fileName(path: string) {
  return path.split('/').pop() ?? path;
}

function fileDir(path: string) {
  const parts = path.split('/');
  return parts.length > 1 ? parts.slice(0, -1).join('/') + '/' : '';
}

/** The short type label printed on the file icon: HTML, JS, ENV, JSON, TXT … */
function extLabel(path: string) {
  const name = fileName(path);
  const dot = name.lastIndexOf('.');
  if (dot <= 0) return name.replace(/^\./, '').toUpperCase().slice(0, 4) || 'FILE';
  return name.slice(dot + 1).toUpperCase().slice(0, 4);
}

const EXT_COLORS: Record<string, string> = {
  HTML: 'bg-orange-600',
  JS: 'bg-yellow-600',
  JSON: 'bg-emerald-700',
  ENV: 'bg-slate-600',
  TXT: 'bg-sky-700',
  CSS: 'bg-indigo-700',
};

function formatSize(text: string) {
  const bytes = new TextEncoder().encode(text).length;
  return bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`;
}

/** A document-shaped icon with a folded corner and the file's type on it. */
function FileIcon({ path }: { path: string }) {
  const ext = extLabel(path);
  return (
    <div className="relative h-16 w-[3.25rem]" aria-hidden="true">
      <svg viewBox="0 0 52 64" className="h-full w-full">
        <path
          d="M4 0h32l16 16v44a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z"
          className="fill-[rgb(var(--bg))] stroke-[rgb(var(--ink)_/_25%)]"
          strokeWidth="1.5"
        />
        <path d="M36 0v12a4 4 0 0 0 4 4h12" className="fill-[rgb(var(--ink)_/_8%)] stroke-[rgb(var(--ink)_/_25%)]" strokeWidth="1.5" />
      </svg>
      <span
        className={`absolute bottom-2.5 left-1 rounded px-1 py-0.5 text-[9px] font-bold leading-none tracking-wide text-white ${EXT_COLORS[ext] ?? 'bg-slate-600'}`}
      >
        {ext}
      </span>
    </div>
  );
}

export function FilesBrowser() {
  const visibleCount = folders.reduce((n, f) => n + f.files.filter((x) => !x.hidden).length, 0);

  return (
    <div className="space-y-6">
      <p className="text-sm text-[rgb(var(--ink)_/_60%)]">
        {folders.length} folders · {visibleCount} files
      </p>

      {folders.map((folder) => {
        const files = folder.files.filter((file) => !file.hidden);
        return (
          <section key={folder.id} id={folder.id} className="card scroll-mt-24 p-0">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgb(var(--border))] p-5">
              <div className="flex items-center gap-3">
                <Folder className="h-6 w-6 fill-amber-400/80 text-amber-500" aria-hidden="true" />
                <div>
                  <h2 className="text-base font-bold text-[rgb(var(--ink))]">{folder.name}</h2>
                  <p className="text-xs text-[rgb(var(--ink)_/_55%)]">
                    {files.length} {files.length === 1 ? 'file' : 'files'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => downloadFolder(folder)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[rgb(var(--border))] px-3 py-1.5 text-sm font-semibold text-[rgb(var(--ink)_/_75%)] hover:border-[rgb(var(--ink)_/_40%)] hover:text-[rgb(var(--ink))]"
              >
                <Download className="h-4 w-4" aria-hidden="true" /> Download folder (.zip)
              </button>
            </div>

            <ul className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {files.map((file) => (
                <li
                  key={file.path}
                  className="group relative flex flex-col items-center gap-2 rounded-xl border border-transparent px-2 pb-3 pt-4 text-center transition hover:border-[rgb(var(--border))] hover:bg-[rgb(var(--ink)_/_3%)]"
                >
                  <FileIcon path={file.path} />
                  <div className="w-full min-w-0">
                    <p className="truncate font-mono text-sm font-semibold text-[rgb(var(--ink))]" title={file.path}>
                      {fileName(file.path)}
                    </p>
                    <p className="truncate text-[11px] text-[rgb(var(--ink)_/_50%)]">
                      {fileDir(file.path) || 'root'} · {formatSize(file.content)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadFile(file)}
                    aria-label={`Download ${file.path}`}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-[rgb(var(--ink)_/_65%)] transition hover:bg-[rgb(var(--ink)_/_6%)] hover:text-[rgb(var(--ink))]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
