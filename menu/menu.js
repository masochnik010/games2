const slotButtons = document.querySelectorAll(".slot-btn");
const playBtn = document.getElementById("play-btn");
const deleteBtn = document.getElementById("delete-btn");
const exitBtn = document.getElementById("exit-btn");
const nameBox = document.getElementById("name-box");
const heroNameInput = document.getElementById("hero-name");
const statusMsg = document.getElementById("status-msg");
const playersSlass = document.querySelectorAll(".player_class");
const classSlot = document.querySelector(".class_slot ");
let selectedSlot = Number(localStorage.getItem("lastSlot")) || 1;
let selectedClass = "warrior";

// Функция получения данных конкретного слота из localStorage
function getSaveData(slotNumber) {
  const raw = localStorage.getItem(`rpg_save_${slotNumber}`);
  return raw ? JSON.parse(raw) : null;
}
function renderClasses() {
  playersSlass.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.class === selectedClass);
  });
}
playersSlass.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedClass = btn.dataset.class;
    renderClasses();
  });
});
// Обновление интерфейса слотов
function renderSlots() {
  slotButtons.forEach((btn) => {
    const slotNum = Number(btn.dataset.slot);
    const save = getSaveData(slotNum);

    if (save) {
      const classLab = save.class === "mage" ? "Маг" : "Мечник";
      btn.textContent = `Слот ${slotNum}: ${save.name} [${classLab}] (Ур. ${save.level}, Золото: ${save.gold})`;
    } else {
      btn.textContent = `Слот ${slotNum}: [Пустой слот — Новая игра]`;
    }

    btn.classList.toggle("active", slotNum === selectedSlot);
  });

  const currentSave = getSaveData(selectedSlot);
  if (!currentSave) {
    nameBox.classList.remove("hidden");
    classSlot.classList.remove("hidden");
  } else {
    nameBox.classList.add("hidden");
    classSlot.classList.add("hidden");
  }
}

// Выбор слота кликом
slotButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedSlot = Number(btn.dataset.slot);
    statusMsg.textContent = "";
    renderSlots();
  });
});

// Кнопка "Играть"
playBtn.addEventListener("click", () => {
  let saveData = getSaveData(selectedSlot);

  // Если слот пустой — создаём нового персонажа
  if (!saveData) {
    const name = heroNameInput.value.trim() || `Герой #${selectedSlot}`;
    const isMage = selectedClass === "mage";
    saveData = {
      class: selectedClass,
      name: name,
      level: 1,
      xp: 0,
      hp: isMage ? 80 : 130,
      maxHp: isMage ? 80 : 130,
      mp: isMage ? 90 : 30,
      maxMp: isMage ? 90 : 30,
      atk: isMage ? 4 : 14,
      atkMag: isMage ? 22 : 0,
      def: isMage ? 2 : 10,
      defMag: isMage ? 8 : 4,
      gold: 50,
      location: "centre",
      equipment: {
        slot1: null,
        slot2: null,
        slot4: null,
        slot5: null,
        slot6: [],
      },
      inventory: [],
    };

    localStorage.setItem(`rpg_save_${selectedSlot}`, JSON.stringify(saveData));
  }

  // Запоминаем последний запущенный слот в localStorage
  localStorage.setItem("lastSlot", String(selectedSlot));

  // Передаём номер активного слота и данные игрока в sessionStorage для страницы игры
  sessionStorage.setItem("activeSlot", String(selectedSlot));
  sessionStorage.setItem("currentPlayer", JSON.stringify(saveData));

  // Переходим на страницу самой игры (путь поправишь под имя своего HTML-файла в папке games)
  window.location.href = "../games/game.html";
});

// Кнопка "Очистить слот" (удобно для тестов)
deleteBtn.addEventListener("click", () => {
  localStorage.removeItem(`rpg_save_${selectedSlot}`);
  heroNameInput.value = "";
  statusMsg.textContent = `Слот ${selectedSlot} очищен.`;
  renderSlots();
});

// Кнопка "Выход"
exitBtn.addEventListener("click", () => {
  sessionStorage.clear();
  statusMsg.textContent =
    "Сессия завершена. Вы можете закрыть вкладку браузера.";
  // Попытка закрыть вкладку (сработает, если страница открыта скриптом)
  window.close();
});

// Первая отрисовка при загрузке меню
renderSlots();
renderClasses();
