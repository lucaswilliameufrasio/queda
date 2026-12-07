/** Regras do queda: obstáculos caem, o jogador desvia com as setas. */

export interface Obstacle {
  x: number
  y: number
  speed: number
}

export interface Game {
  width: number
  height: number
  playerX: number
  obstacles: Obstacle[]
  score: number
  best: number
  over: boolean
  paused: boolean
  elapsed: number
  seed: number
}

export const WIDTH = 40
export const HEIGHT = 18

export function createGame(width = WIDTH, height = HEIGHT, best = 0, seed = 7): Game {
  return {
    width,
    height,
    playerX: Math.floor(width / 2),
    obstacles: [],
    score: 0,
    best,
    over: false,
    paused: false,
    elapsed: 0,
    seed,
  }
}

function random(game: Game): number {
  game.seed = (Math.imul(game.seed, 1664525) + 1013904223) >>> 0
  return game.seed / 4294967296
}

export function movePlayer(game: Game, delta: number): void {
  game.playerX = Math.max(0, Math.min(game.width - 1, game.playerX + delta))
}

export function togglePause(game: Game): void {
  if (!game.over) game.paused = !game.paused
}

/** Avança o jogo. Mutação de propósito: é um loop de 20 quadros por segundo. */
export function step(game: Game, deltaMs: number): void {
  if (game.over || game.paused) return
  const delta = Math.max(0, deltaMs) / 1000
  const interval = Math.max(260, 700 - game.score * 8)

  game.elapsed += Math.max(0, deltaMs)
  while (game.elapsed >= interval) {
    game.elapsed -= interval
    game.obstacles.push({
      x: Math.floor(random(game) * game.width),
      y: 0,
      speed: 7 + Math.min(14, game.score * 0.2),
    })
  }

  const remaining: Obstacle[] = []
  for (const obstacle of game.obstacles) {
    obstacle.y += obstacle.speed * delta
    const row = Math.floor(obstacle.y)
    if (row === game.height - 1 && obstacle.x === game.playerX) {
      game.over = true
      game.best = Math.max(game.best, game.score)
      return
    }
    if (row >= game.height) {
      game.score++
      continue
    }
    remaining.push(obstacle)
  }
  game.obstacles = remaining
}

export function restart(game: Game): Game {
  return createGame(game.width, game.height, game.best, game.seed + 1)
}
