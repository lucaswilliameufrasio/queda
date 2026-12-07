/** TUI do queda: um campo fixo, obstáculos caindo e o jogador embaixo. */
import {
  type AppOptions,
  type Frame,
  type Key,
  matchesShortcut,
  paint,
  type Rect,
  text,
} from "tui"

import { createGame, HEIGHT, movePlayer, restart, step, togglePause, WIDTH } from "./game.ts"

export interface QuedaOptions {
  best?: number
  onBest?: (best: number) => void
  onQuit?: () => void
}

export function createQueda(options: QuedaOptions): AppOptions {
  const onQuit = options.onQuit ?? (() => process.exit(0))
  const onBest = options.onBest ?? (() => {})
  let saved = options.best ?? 0
  let game = createGame(WIDTH, HEIGHT, saved)
  let handled = false

  function arena(frame: Frame): Rect {
    const x = Math.max(0, Math.floor((frame.rect.columns - WIDTH) / 2))
    const y = Math.max(2, Math.floor((frame.rect.rows - HEIGHT) / 2))
    return { x, y, columns: WIDTH, rows: HEIGHT }
  }

  function overlay(frame: Frame, rect: Rect, title: string, subtitle: string): void {
    const box: Rect = { x: rect.x + 6, y: rect.y + Math.floor(rect.rows / 2) - 1, columns: rect.columns - 12, rows: 3 }
    paint(frame, box, { bg: "#1d2021" })
    const first = `${title}`
    text(frame, box.x + Math.max(0, Math.floor((box.columns - first.length) / 2)), box.y, first, {
      fg: "#fabd2f",
      bg: "#1d2021",
      bold: true,
    })
    text(frame, box.x + Math.max(0, Math.floor((box.columns - subtitle.length) / 2)), box.y + 1, subtitle, {
      fg: "#d5c4a1",
      bg: "#1d2021",
    })
  }

  return {
    fps: 20,
    view: (frame) => {
      step(game, frame.delta)

      if (game.over && !handled) {
        handled = true
        if (game.best > saved) {
          saved = game.best
          onBest(game.best)
        }
      }

      const rect = arena(frame)
      const right = `pontos ${game.score} · recorde ${game.best}`
      text(frame, 1, 0, "queda", frame.theme.heading, frame.rect)
      if (frame.rect.columns - right.length - 1 > 8) {
        text(frame, frame.rect.columns - right.length - 1, 0, right, frame.theme.muted)
      }

      paint(frame, rect, { bg: "#101014" })
      text(frame, rect.x, rect.y - 1, "─".repeat(rect.columns), frame.theme.muted, frame.rect)
      text(frame, rect.x, rect.y + rect.rows, "─".repeat(rect.columns), frame.theme.muted, frame.rect)

      for (const obstacle of game.obstacles) {
        const row = Math.floor(obstacle.y)
        if (row < 0 || row >= rect.rows) continue
        text(frame, rect.x + obstacle.x, rect.y + row, "▼", { fg: "#fb4934" }, rect)
      }
      text(frame, rect.x + game.playerX, rect.y + rect.rows - 1, "▲", { fg: "#b8bb26", bold: true }, rect)

      if (game.over) overlay(frame, rect, "FIM", `pontos ${game.score} · enter para jogar de novo`)
      else if (game.paused) overlay(frame, rect, "pausado", "p ou espaço para voltar")

      text(frame, 1, frame.rect.rows - 1, "←→ mover · p pausa · q sair", frame.theme.muted, frame.rect)
    },

    keys: (key: Key) => {
      if (matchesShortcut(key, "q") || matchesShortcut(key, "ctrl+c")) {
        onQuit()
        return true
      }
      if (game.over) {
        if (matchesShortcut(key, "enter")) {
          game = restart(game)
          handled = false
          return true
        }
        return false
      }
      if (matchesShortcut(key, "p") || matchesShortcut(key, "space")) {
        togglePause(game)
        return true
      }
      if (matchesShortcut(key, "left") || matchesShortcut(key, "h")) {
        movePlayer(game, -1)
        return true
      }
      if (matchesShortcut(key, "right") || matchesShortcut(key, "l")) {
        movePlayer(game, 1)
        return true
      }
      return false
    },
  }
}
