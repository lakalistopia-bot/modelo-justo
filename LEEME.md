# modelo-justo

Mod para Claude Code que sugiere el modelo adecuado para cada tarea.

## Qué hace

- Cada vez que escribes una petición, muestra un aviso: `Modelo justo: Haiku (tarea mecánica) · cambia con /model haiku`.
- Barra de estado opcional: `Modelo justo: usa Opus (requiere análisis) · ahora Sonnet`, o `✓` si ya usas el adecuado.
- Comando `/modelo-justo:recomienda <tarea>` para preguntarlo directamente.

## Instalar

1. Descomprime el .zip en una carpeta de tu ordenador, por ejemplo `Documents/modelo-justo`.
2. En Claude Code, escribe:
   `/plugin marketplace add ~/Documents/modelo-justo`
   `/plugin install modelo-justo@kalistopia`
3. Reinicia Claude Code.
4. Opcional: escribe `/modelo-justo:activar-barra` para la barra de estado.

Si algún paso falla, pídele a Claude Code: «instala el plugin que hay en esta carpeta».

## Ajustar

Las palabras que deciden cada modelo están al principio de `scripts/clasifica.js` (listas `LIGERO` y `PESADO`). Puedes añadir las tuyas.
