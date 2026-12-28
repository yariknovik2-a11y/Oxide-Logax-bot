
const GROUP_ID = -1005844830588

export function registerCommands(bot) {
  // Бот работает только в разрешённой группе
  bot.use(async (ctx, next) => {
    if (ctx.chat?.id !== GROUP_ID) return
    await next()
  })

  bot.command("start", async (ctx) => {
    await ctx.reply(
      "Добро пожаловать в Oxide Logax!\n\nБот управления игровым сообществом."
    )
  })

  bot.command("help", async (ctx) => {
    await ctx.reply(
      "OXIDE LOGAX — команды\n\n" +
      "/start — запуск бота\n" +
      "/help — список команд\n" +
      "/id — ID группы и пользователя\n" +
      "/reg ID — регистрация\n" +
      "/unreg ID — отвязка аккаунта\n" +
      "/info — информация об игроке\n" +
      "/online — игровой онлайн\n" +
      "/ban — бан\n" +
      "/kick — кик\n" +
      "/mute — мут\n\n" +
      "Игровые команды будут подключены после создания базы данных и API."
    )
  })

  bot.command("id", async (ctx) => {
    await ctx.reply(
      `Chat ID: ${ctx.chat.id}\nUser ID: ${ctx.from?.id ?? "unknown"}`
    )
  })

  bot.command("ping", (ctx) => ctx.reply("Oxide Logax работает!"))
}
