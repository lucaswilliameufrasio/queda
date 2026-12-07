import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"

export function defaultBestPath(): string {
  const base = process.env.XDG_STATE_HOME ?? join(process.env.HOME ?? "", ".local", "state")
  return process.env.QUEDA_SCORE ?? join(base, "queda", "score.json")
}

export function readBest(path: string): number {
  try {
    const parsed = JSON.parse(readFileSync(path, "utf8")) as { best?: unknown }
    return typeof parsed.best === "number" && parsed.best > 0 ? Math.floor(parsed.best) : 0
  } catch {
    return 0
  }
}

export function writeBest(path: string, best: number): void {
  mkdirSync(dirname(path), { recursive: true })
  const temporary = `${path}.tmp`
  writeFileSync(temporary, JSON.stringify({ best }))
  renameSync(temporary, path)
}
