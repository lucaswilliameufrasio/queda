#!/usr/bin/env node
import { runApp } from "tui"

import { createQueda } from "./app.ts"
import { defaultBestPath, readBest, writeBest } from "./best.ts"

if (process.argv.includes("--version") || process.argv.includes("-v")) {
  console.log("queda 0.1.0")
  process.exit(0)
}

const path = defaultBestPath()

runApp(
  createQueda({
    best: readBest(path),
    onBest: (best) => writeBest(path, best),
  }),
)
