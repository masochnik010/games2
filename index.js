const express = require("express");
const path = require("path");
const { exec } = require("child_process");

const app = express();
const PORT = 3000;
const URL = `http://localhost:${PORT}`;

app.use(express.json());

// Раздаём статические файлы из папок проекта
app.use("/menu", express.static(path.join(__dirname, "menu")));
app.use("/games", express.static(path.join(__dirname, "games")));
app.use("/galere", express.static(path.join(__dirname, "galere")));

// Главная страница открывает вступительное меню
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "menu", "sait.html"));
});

// Отдельный маршрут для самой игры
app.get("/game", (req, res) => {
  res.sendFile(path.join(__dirname, "games", "game.html"));
});

// Базовый маршрут API для проверки и логирования сессии
app.post("/api/session", (req, res) => {
  const { name, heroClass, level, gold } = req.body || {};

  if (!name || typeof name !== "string") {
    return res
      .status(400)
      .json({ ok: false, error: "Некорректное имя игрока" });
  }

  return res.status(200).json({
    ok: true,
    sessionToken: `sess_${Date.now()}`,
    player: {
      name,
      heroClass,
      level: Number(level) || 1,
      gold: Number(gold) || 0,
    },
  });
});

// Автооткрытие браузера при запуске сервера
function openBrowser(targetUrl) {
  const cmd =
    process.platform === "win32"
      ? `start "" "${targetUrl}"`
      : process.platform === "darwin"
        ? `open "${targetUrl}"`
        : `xdg-open "${targetUrl}"`;

  exec(cmd);
}

app.listen(PORT, () => {
  console.log(`Сервер запущен: ${URL}`);
  openBrowser(URL);
});
