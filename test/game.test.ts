import assert from "node:assert/strict"
import { test } from "node:test"

import { createGame, movePlayer, restart, step } from "../src/game.ts"

test("começa no meio, sem obstáculo", () => {
  const game = createGame(40, 18, 12)
  assert.equal(game.playerX, 20)
  assert.equal(game.obstacles.length, 0)
  assert.equal(game.best, 12)
})

test("o jogador não sai do campo", () => {
  const game = createGame(10, 8)
  movePlayer(game, -99)
  assert.equal(game.playerX, 0)
  movePlayer(game, 99)
  assert.equal(game.playerX, 9)
})

test("solta um obstáculo por intervalo", () => {
  const game = createGame(40, 18)
  step(game, 300)
  assert.equal(game.obstacles.length, 0)
  step(game, 500)
  assert.equal(game.obstacles.length, 1)
})

test("bater no obstáculo termina o jogo e guarda o recorde", () => {
  const game = createGame(40, 18, 0)
  game.score = 5
  game.obstacles.push({ x: game.playerX, y: game.height - 1.2, speed: 10 })
  step(game, 100)
  assert.equal(game.over, true)
  assert.equal(game.best, 5)
})

test("passar pelo obstáculo pontua", () => {
  const game = createGame(40, 18)
  game.obstacles.push({ x: game.playerX === 0 ? 1 : 0, y: game.height - 0.5, speed: 10 })
  step(game, 100)
  assert.equal(game.over, false)
  assert.equal(game.score, 1)
  assert.equal(game.obstacles.length, 0)
})

test("pausado não anda; restart preserva o recorde", () => {
  const game = createGame(40, 18, 9)
  game.paused = true
  step(game, 5000)
  assert.equal(game.obstacles.length, 0)
  const next = restart(game)
  assert.equal(next.best, 9)
  assert.equal(next.score, 0)
  assert.equal(next.over, false)
})
