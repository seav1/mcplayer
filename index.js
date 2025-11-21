const mineflayer = require("mineflayer");

const port = process.env.SERVER_PORT
const host = "127.0.0.1";

const bot = mineflayer.createBot({
  host,
  port,
  username: "mcplayer"
});

bot.on("spawn", () => {
  console.log("player is online!");
});
