
import fs from "node:fs"
import path from "node:path"

const DATA_DIR = process.env.DATA_DIR || "./data"
const DB_FILE = path.join(DATA_DIR, "players.json")

fs.mkdirSync(DATA_DIR, { recursive: true })

function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ players: [] }, null, 2))
  }
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"))
}

function writeDB(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2))
}

export function registerPlayer(gameId, telegramId, username) {
  const db = readDB()

  if (db.players.some(p => p.gameId === gameId)) {
    return { ok: false, error: "Этот игровой ID уже зарегистрирован." }
  }

  if (db.players.some(p => p.telegramId === telegramId)) {
    return { ok: false, error: "У тебя уже привязан игровой аккаунт." }
  }

  db.players.push({
    gameId,
    telegramId,
    username: username || null,
    role: "player",
    registeredAt: new Date().toISOString()
  })

  writeDB(db)
  return { ok: true }
}

export function unregisterPlayer(gameId) {
  const db = readDB()
  const index = db.players.findIndex(p => p.gameId === gameId)

  if (index === -1) return false

  db.players.splice(index, 1)
  writeDB(db)
  return true
}

export function findPlayer(gameId) {
  return readDB().players.find(p => p.gameId === gameId) || null
}
