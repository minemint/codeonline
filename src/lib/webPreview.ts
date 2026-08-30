import type { WebFiles } from './languages'

export const PREVIEW_MESSAGE_SOURCE = 'codeonline-preview'

export interface ConsoleEntry {
  level: 'log' | 'warn' | 'error' | 'info'
  text: string
}

/** Escape a `</script>` sequence so user JS can't terminate its own tag early. */
export function escapeClosingScriptTag(js: string): string {
  return js.replace(/<\/script/gi, '<\\/script')
}

const CONSOLE_BRIDGE = `<script>
(function () {
  var send = function (level, args) {
    try {
      window.parent.postMessage({
        source: '${PREVIEW_MESSAGE_SOURCE}',
        level: level,
        text: Array.prototype.map.call(args, function (a) {
          if (a instanceof Error) return a.stack || (a.name + ': ' + a.message);
          if (typeof a === 'object' && a !== null) {
            try { return JSON.stringify(a); } catch (e) { return String(a); }
          }
          return String(a);
        }).join(' ')
      }, '*');
    } catch (e) { /* messaging must never break the page */ }
  };

  ['log', 'info', 'warn', 'error'].forEach(function (level) {
    var original = console[level];
    console[level] = function () {
      send(level, arguments);
      if (original) original.apply(console, arguments);
    };
  });

  window.addEventListener('error', function (event) {
    send('error', [event.message + ' (line ' + event.lineno + ')']);
  });
  window.addEventListener('unhandledrejection', function (event) {
    send('error', ['Unhandled promise rejection: ' + event.reason]);
  });
})();
</script>`

/**
 * Compose the three web files into a single self-contained document for the
 * sandboxed iframe. User CSS goes in <head>, the console bridge and user JS
 * at the end of <body>. When user HTML has no <body>/<head>, we wrap it.
 */
export function buildPreviewDoc(files: WebFiles): string {
  const { html, css, js } = files

  const hasHead = /<head(\s[^>]*)?>/i.test(html)
  const hasBody = /<body(\s[^>]*)?>/i.test(html)

  const styleTag = `<style>\n${css}\n</style>`
  const scriptTag = `<script>\n${escapeClosingScriptTag(js)}\n</script>`
  const tail = `${CONSOLE_BRIDGE}\n${scriptTag}`

  if (hasHead && hasBody) {
    return html.replace(/<\/head>/i, `${styleTag}\n</head>`).replace(/<\/body>/i, `${tail}\n</body>`)
  }

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
${styleTag}
</head>
<body>
${html}
${tail}
</body>
</html>`
}
