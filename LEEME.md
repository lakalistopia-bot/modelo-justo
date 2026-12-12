# modelo-justo

Mod para Claude Code que sugiere el modelo adecuado para cada tarea.

## Qué hace

- Cada vez que escribes una petición, muestra un aviso: `Modelo justo: Haiku (tarea mecánica) · cambia con /model haiku`.
- Barra de estado opcional: `Modelo justo: usa Opus (requiere análisis) · ahora Sonnet`, o `✓` si ya usas el adecuado.
- Comando `/modelo-justo:recomienda <tarea>` para preguntarlo directamente.

## Instalar

1. En Claude Code, escribe:
   `/plugin marketplace add lakalistopia-bot/modelo-justo`
   `/plugin install modelo-justo@kalistopia`
2. Reinicia Claude Code.
3. Opcional: escribe `/modelo-justo:activar-barra` para la barra de estado.

También funciona desde una copia en tu ordenador: `/plugin marketplace add ~/ruta/a/modelo-justo`.

Si algún paso falla, pídele a Claude Code: «instala el plugin que hay en esta carpeta».

## Estructura

```
.claude-plugin/   plugin.json y marketplace.json (carpeta oculta en el Mac)
commands/         recomienda.md, activar-barra.md
hooks/            hooks.json
scripts/          clasifica.js, barra.js
```

Los archivos tienen que estar en estas carpetas: si se mueven, el plugin deja de funcionar.

## Ajustar

Las palabras que deciden cada modelo están al principio de `scripts/clasifica.js` (listas `LIGERO` y `PESADO`). Puedes añadir las tuyas. Cada palabra cuenta solo si aparece entera, así que añade también las formas que uses (por ejemplo `traduce` y `traducir`).
