import {
  registerPlayer,
  unregisterPlayer,
  findPlayer
} from "./database.js"

const GROUP_ID = -1005844830588

export function registerCommands(bot) {
  bot.use(async (ctx, next) => {
    if (ctx.chat?.id !== GROUP_ID) return
    await next()
  })

  bot.command("start", ctx =>
    ctx.reply("Добро пожаловать в Oxide Logax!")
  )

  bot.command("help", ctx =>
    ctx.reply(
      "КОМАНДЫ OXIDE LOGAX\n\n" +
      "/reg ID — регистрация\n" +
      "/unreg ID — отвязка аккаунта\n" +
      "/info ID — информация об игроке\n" +
      "/ping — проверка бота"
    )
  )

  bot.command("ping", ctx =>
    ctx.reply("Oxide Logax работает!")
  )

  bot.command("reg", async ctx => {
    const gameId = ctx.match.trim()
    const telegramId = String(ctx.from.id)
    const username = ctx.from.username || ""

    if (!gameId) {
      return ctx.reply("Использование: /reg ID")
    }

    if (!/^[a-zA-Z0-9_-]{3,40}$/.test(gameId)) {
      return ctx.reply("Неверный формат игрового ID.")
    }

    const result = registerPlayer(gameId, telegramId, username)

    if (!result.ok) {
      return ctx.reply(result.error)
    }

    await ctx.reply(
      `Аккаунт ${gameId} успешно привязан к Telegram!`
    )
  })

  bot.command("unreg", async ctx => {
    const gameId = ctx.match.trim()

    if (!gameId) {
      return ctx.reply("Использование: /unreg ID")
    }

    const player = findPlayer(gameId)

    if (!player) {
      return ctx.reply("Игрок не найден.")
    }

    // Пока доступ только владельцу группы.
    if (ctx.from.id !== Number(process.env.OWNER_TELEGRAM_ID)) {
      return ctx.reply("Недостаточно прав.")
    }

    unregisterPlayer(gameId)
    await ctx.reply(`Аккаунт ${gameId} отвязан.`)
  })

  bot.command("info", async ctx => {
    const gameId = ctx.match.trim()

    if (!gameId) {
      return ctx.reply("Использование: /info ID")
    }

    const player = findPlayer(gameId)

    if (!player) {
      return ctx.reply("Игрок не найден.")
    }

    await ctx.reply(
      `Игровой ID: ${player.gameId}\n` +
      `Telegram ID: ${player.telegramId}\n` +
      `Telegram Tag: ${player.username ? "@" + player.username : "Не установлен"}\n` +
      `Роль: ${player.role}`
    )
  })

  bot.command("id", ctx =>
    ctx.reply(`Chat ID: ${ctx.chat.id}\nUser ID: ${ctx.from.id}`)
  )
}
