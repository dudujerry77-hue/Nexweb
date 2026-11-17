// Runs before paint to avoid a light/dark flash. Reads the stored
// preference; falls back to the OS preference. Mirrors the real Dasenter
// app's own ThemeScript (src/components/ThemeScript.tsx there) — same
// mechanism, ported here since Nexweb is a separate app/origin.
export function ThemeScript() {
  const code = `
    (function () {
      try {
        var stored = localStorage.getItem('dasenter-web-theme');
        var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        if (theme === 'dark') document.documentElement.classList.add('dark');
      } catch (e) {}
    })();
  `;
  // eslint-disable-next-line react/no-danger
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
