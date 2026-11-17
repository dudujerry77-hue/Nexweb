'use client';

import { Download, Folder, FolderOpen, FileText } from 'lucide-react';
import { CodeBlock } from '@/components/CodeBlock';
import { folders, type FileFolder } from '@/content/files';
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

export function FilesBrowser() {
  return (
    <div className="space-y-6">
      {folders.map((folder) => (
        <details key={folder.id} id={folder.id} open className="group card scroll-mt-24 p-0">
          <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-5">
            <span className="flex items-center gap-3 text-lg font-bold text-[rgb(var(--ink))]">
              <Folder className="h-5 w-5 group-open:hidden" aria-hidden="true" />
              <FolderOpen className="hidden h-5 w-5 group-open:block" aria-hidden="true" />
              {folder.name}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                downloadFolder(folder);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[rgb(var(--border))] px-3 py-1.5 text-sm font-semibold text-[rgb(var(--ink)_/_75%)] hover:border-accent-300 hover:text-accent-700"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Download folder (.zip)
            </button>
          </summary>

          <div className="space-y-6 border-t border-[rgb(var(--border))] p-5">
            {folder.files.filter((file) => !file.hidden).map((file) => (
              <div key={file.path}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 font-mono text-sm font-semibold text-[rgb(var(--ink))]">
                    <FileText className="h-4 w-4 text-[rgb(var(--ink)_/_50%)]" aria-hidden="true" /> {file.path}
                  </p>
                  <button
                    type="button"
                    onClick={() => downloadBlob(file.path.split('/').pop() ?? file.path, file.content, mimeFor(file.path))}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-700 hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download
                  </button>
                </div>
                <CodeBlock language={file.language} code={file.content} />
              </div>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
