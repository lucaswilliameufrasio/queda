# queda

Arcade de terminal: desvie do que cai. Campo fixo, obstáculos cada vez mais
rápidos, recorde salvo em disco.

```
queda                                          pontos 12 · recorde 30
────────────────────────────────────────────────
                  ▼          ▼
        ▼                ▼
                     ▲
────────────────────────────────────────────────
←→ mover · p pausa · q sair
```

## Requisitos

Requer Node 26 — `mise install` respeita o `mise.toml`.

## Uso

```sh
npm install
npm run build
ln -sfn "$PWD/bin/queda" ~/.local/bin/queda
queda
```

Teclas: `←/→` (ou `h/l`) movem, `p`/`espaço` pausam, `enter` recomeça quando
termina, `q` sai. O recorde fica em `~/.local/state/queda/score.json`.

## Popup no Herdr

```toml
[[keys.command]]
key = "prefix+i"
type = "popup"
command = "queda"
description = "queda: arcade"
width = "70%"
height = "80%"
```

Confira antes que `prefix+i` está livre no seu config e nos defaults.

## Como funciona

`src/game.ts` tem as regras puras (`step`, `movePlayer`, `restart`) e um
gerador determinístico — os testes passam o tempo à mão. A TUI só desenha e
traduz teclas; `frame.delta` move o mundo a 20 quadros por segundo.
