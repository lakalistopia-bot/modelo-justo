---
description: Activa la barra de estado de modelo-justo
---

Activa la barra de estado del plugin modelo-justo:

1. Copia el archivo `${CLAUDE_PLUGIN_ROOT}/scripts/barra.js` a `~/.claude/modelo-justo-barra.js`. Si la variable no se resuelve, busca `barra.js` dentro de `~/.claude/plugins` en una carpeta llamada `modelo-justo`.
2. En `~/.claude/settings.json`, añade o sustituye la clave `statusLine` por:
   `{ "type": "command", "command": "node ~/.claude/modelo-justo-barra.js" }`
   Conserva el resto del archivo tal como está. Si ya había otra `statusLine`, avísame antes de sustituirla.
3. Confírmame en una línea que está hecho.
