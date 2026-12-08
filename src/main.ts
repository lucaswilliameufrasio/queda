#!/usr/bin/env node
import { runApp } from "tui"

import { createQueda } from "./app.ts"
import { defaultBestPath, readBest, writeBest } from "./best.ts"

import { VERSION } from "./version.ts"

const HELP = `queda — arcade de terminal

uso:
  queda                 abre o jogo
  queda --version       mostra a versão
  queda --help          mostra esta ajuda`

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log(HELP)
  process.exit(0)
}

if (process.argv.includes("--version") || process.argv.includes("-v")) {
  console.log(`queda ${VERSION}`)
  process.exit(0)
}

const path = defaultBestPath()

runApp(
  createQueda({
    best: readBest(path),
    onBest: (best) => writeBest(path, best),
  }),
)
