import assert from "node:assert/strict"
import { test } from "node:test"

import { createTestApp } from "tui"

import { createQueda } from "../src/app.ts"

function app() {
  return createTestApp({
    ...createQueda({ best: 3, onQuit: () => {} }),
    columns: 110,
    rows: 30,
  })
}

test("desenha o campo, o jogador e o placar", () => {
  const screen = app()
  screen.settle()
  const text = screen.screen().join("\n")
  assert.match(text, /queda/)
  assert.match(text, /pontos 0 · recorde 3/)
  assert.ok(screen.find("▲"))
})

test("a seta move o jogador", () => {
  const game = app()
  game.settle()
  const before = game.find("▲")
  game.press("right")
  game.settle()
  const after = game.find("▲")
  assert.equal(after?.x, (before?.x ?? 0) + 1)
})

test("p pausa e mostra o aviso", () => {
  const game = app()
  game.settle()
  game.press("p")
  game.settle()
  assert.match(game.screen().join("\n"), /pausado/)
})
