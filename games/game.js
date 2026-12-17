const activeSlot =
  sessionStorage.getItem("activeSlot") ||
  localStorage.getItem("lastSlot") ||
  "1";

function loadPlayer() {
  const sessionData = sessionStorage.getItem("currentPlayer");
  if (sessionData) return JSON.parse(sessionData);

  const localData = localStorage.getItem(`rpg_save_${activeSlot}`);
  if (localData) return JSON.parse(localData);

  return null;
}

const player = loadPlayer();

if (!player) {
  window.location.href = "/";
}

function saveProgress() {
  const serialized = JSON.stringify(player);
  sessionStorage.setItem("currentPlayer", serialized);
  localStorage.setItem(`rpg_save_${activeSlot}`, serialized);
}

const INV_CAPACITY = 45;

const heroNameEl = document.getElementById("hero-name");
const heroClassEl = document.getElementById("hero-class");
const hpFillEl = document.getElementById("hp-fill");
const hpTextEl = document.getElementById("hp-text");
const mpFillEl = document.getElementById("mp-fill");
const mpTextEl = document.getElementById("mp-text");
const playerSpriteEl = document.getElementById("player-sprite");
const locationNameEl = document.getElementById("location-name");
const arenaEl = document.getElementById("arena");
const battleLogEl = document.getElementById("battle-log");
const backMenuBtn = document.getElementById("back-menu-btn");

const enemiesDiamondEl = document.querySelector(".enemies-diamond");
const actionsButtonsEl = document.getElementById("actions-buttons");
const battleStartBoxEl = document.getElementById("battle-start-box");
const startBattleBtn = document.getElementById("start-battle-btn");
const npsButtonsEl = document.getElementById("nps-buttons");
const travelButtonsEl = document.getElementById("travel-buttons");
const panelTitleEl = document.querySelector("#actions-panel h3");

const npsModalEl = document.getElementById("nps-modal");
const npsModalAvatarEl = document.getElementById("nps-modal-avatar");
const npsModalNameEl = document.getElementById("nps-modal-name");
const npsModalGoldEl = document.getElementById("nps-modal-gold");
const npsModalBodyEl = document.getElementById("nps-modal-body");
const npsModalCloseBtn = document.getElementById("nps-modal-close");

const openInventoryBtn = document.getElementById("open-inventory-btn");
const inventoryModalEl = document.getElementById("inventory-modal");
const inventoryModalCloseBtn = document.getElementById("inventory-modal-close");
const inventoryGridEl = document.getElementById("inventory-grid");
const inventoryDetailsEl = document.getElementById("inventory-details");
const invSlotsCounterEl = document.getElementById("inv-slots-counter");

let selectedInvIndex = null;

function addLog(message) {
  const line = document.createElement("p");
  line.textContent = `> ${message}`;
  battleLogEl.appendChild(line);
  battleLogEl.scrollTop = battleLogEl.scrollHeight;
}

function findItemMeta(itemKey) {
  if (typeof lyt === "undefined") return null;
  for (const cat of Object.values(lyt)) {
    if (cat && typeof cat === "object" && itemKey in cat) {
      return cat[itemKey];
    }
  }
  return null;
}

function getItemTitle(itemKey) {
  const meta = findItemMeta(itemKey);
  return meta && meta.name ? meta.name : itemKey.replaceAll("_", " ");
}

function addItemToInventory(itemKey, count = 1) {
  if (!Array.isArray(player.inventory)) player.inventory = [];
  const found = player.inventory.find((entry) => entry.key === itemKey);
  if (found) {
    found.count += count;
    return true;
  }
  if (player.inventory.length >= INV_CAPACITY) {
    addLog("Инвентарь переполнен (45/45)!");
    return false;
  }
  player.inventory.push({ key: itemKey, count });
  return true;
}

function removeOneFromInventory(index) {
  const entry = player.inventory[index];
  if (!entry) return;
  entry.count -= 1;
  if (entry.count <= 0) {
    player.inventory.splice(index, 1);
    selectedInvIndex = null;
  }
}

function getConnectedLocations(locData) {
  if (!locData || !locData.ex || typeof locData.ex !== "object") {
    return [];
  }
  return Object.entries(locData.ex);
}
function renderNpsButtons(locData) {
  npsButtonsEl.innerHTML = "";

  if (
    !locData.isSafe ||
    !Array.isArray(locData.nps) ||
    locData.nps.length === 0
  ) {
    npsButtonsEl.classList.add("hidden");
    return;
  }

  npsButtonsEl.classList.remove("hidden");

  locData.nps.forEach((npsKey) => {
    const npsData =
      typeof nps !== "undefined" && nps.list ? nps.list[npsKey] : null;
    if (!npsData) return;

    const btn = document.createElement("button");
    btn.className = "nps-btn";
    btn.innerHTML = `<img src="/galere/${npsKey}.png" alt="${npsData.name}"><span>${npsData.name}</span>`;

    btn.addEventListener("click", () => {
      openNpsInteraction(npsKey, npsData);
    });

    npsButtonsEl.appendChild(btn);
  });
}

function openNpsInteraction(npsKey, npsData) {
  npsModalAvatarEl.src = `/galere/${npsKey}.png`;
  npsModalNameEl.textContent = npsData.name;
  npsModalGoldEl.textContent = `Ваше золото: ${player.gold}`;
  npsModalBodyEl.innerHTML = "";

  if (npsData.products) {
    const title = document.createElement("div");
    title.className = "nps-section-title";
    title.textContent = "Товары на продажу";
    npsModalBodyEl.appendChild(title);

    Object.values(npsData.products).forEach(([itemKey, price]) => {
      const meta = findItemMeta(itemKey);
      const itemName = getItemTitle(itemKey);
      const slotInfo =
        meta && meta.expensesSlot !== undefined
          ? meta.expensesSlot === 0
            ? "Расходник"
            : `Слот: ${meta.expensesSlot}`
          : "";

      const row = document.createElement("div");
      row.className = "nps-row";
      row.innerHTML = `
        <div class="nps-row-info">
          <strong>${itemName}</strong>
          <span class="nps-row-sub">${slotInfo}</span>
        </div>
        <button class="nps-buy-btn" ${player.gold < price ? "disabled" : ""}>
          Купить (${price} зол.)
        </button>
      `;

      row.querySelector("button").addEventListener("click", () => {
        if (player.gold < price) return;
        if (!addItemToInventory(itemKey, 1)) return;
        player.gold -= price;
        saveProgress();
        renderUI();
        addLog(`Куплено у ${npsData.name}: ${itemName} за ${price} зол.`);
        openNpsInteraction(npsKey, npsData);
      });

      npsModalBodyEl.appendChild(row);
    });
  }

  if (npsKey === "bab_zinu" && npsData.heal) {
    const healTitle = document.createElement("div");
    healTitle.className = "nps-section-title";
    healTitle.textContent = "Восстановление здоровья и маны";
    npsModalBodyEl.appendChild(healTitle);

    Object.values(npsData.heal).forEach(([percent, hpCost, mpCost]) => {
      const pctLabel = Math.round(percent * 100);
      const hpGain = Math.round(player.maxHp * percent);
      const mpGain = Math.round(player.maxMp * percent);

      const hpRow = document.createElement("div");
      hpRow.className = "nps-row";
      const needHp = player.hp < player.maxHp;
      hpRow.innerHTML = `
        <div class="nps-row-info">
          <strong>Восстановить ${pctLabel}% HP (+${hpGain})</strong>
          <span class="nps-row-sub">Текущее HP: ${player.hp}/${player.maxHp}</span>
        </div>
        <button class="nps-buy-btn" ${!needHp || player.gold < hpCost ? "disabled" : ""}>
          Лечить (${hpCost} зол.)
        </button>
      `;
      hpRow.querySelector("button").addEventListener("click", () => {
        if (player.gold < hpCost || player.hp >= player.maxHp) return;
        player.gold -= hpCost;
        player.hp = Math.min(player.maxHp, player.hp + hpGain);
        saveProgress();
        renderUI();
        addLog(`${npsData.name} восстановила ${pctLabel}% HP.`);
        openNpsInteraction(npsKey, npsData);
      });
      npsModalBodyEl.appendChild(hpRow);

      const mpRow = document.createElement("div");
      mpRow.className = "nps-row";
      const needMp = player.mp < player.maxMp;
      mpRow.innerHTML = `
        <div class="nps-row-info">
          <strong>Восстановить ${pctLabel}% MP (+${mpGain})</strong>
          <span class="nps-row-sub">Текущая MP: ${player.mp}/${player.maxMp}</span>
        </div>
        <button class="nps-buy-btn" ${!needMp || player.gold < mpCost ? "disabled" : ""}>
          Восстановить (${mpCost} зол.)
        </button>
      `;
      mpRow.querySelector("button").addEventListener("click", () => {
        if (player.gold < mpCost || player.mp >= player.maxMp) return;
        player.gold -= mpCost;
        player.mp = Math.min(player.maxMp, player.mp + mpGain);
        saveProgress();
        renderUI();
        addLog(`${npsData.name} восстановила ${pctLabel}% MP.`);
        openNpsInteraction(npsKey, npsData);
      });
      npsModalBodyEl.appendChild(mpRow);
    });
  }

  if (npsKey === "yorick" && npsData.quests) {
    if (!player.quests) player.quests = {};

    const qTitle = document.createElement("div");
    qTitle.className = "nps-section-title";
    qTitle.textContent = "Контракты на монстров";
    npsModalBodyEl.appendChild(qTitle);

    Object.entries(npsData.quests).forEach(
      ([qId, [enemyKey, targetCount, rewardGold]]) => {
        const enemyName =
          typeof vrag !== "undefined" && vrag[enemyKey]
            ? vrag[enemyKey].name
            : enemyKey;
        const progress = player.quests[qId];

        const row = document.createElement("div");
        row.className = "nps-row";

        let btnText = `Взять (${rewardGold} зол.)`;
        let disabled = false;
        let statusText = `Цель: победить ${enemyName} (${targetCount} шт.)`;

        if (progress === "done") {
          btnText = "Выполнено";
          disabled = true;
          statusText = `Контракт закрыт (награда ${rewardGold} зол. получена)`;
        } else if (typeof progress === "number") {
          if (progress >= targetCount) {
            btnText = `Сдать (+${rewardGold} зол.)`;
            statusText = `Готово! Убито: ${progress}/${targetCount}`;
          } else {
            btnText = `В процессе (${progress}/${targetCount})`;
            disabled = true;
            statusText = `Убито: ${progress} из ${targetCount}`;
          }
        }

        row.innerHTML = `
          <div class="nps-row-info">
            <strong>Охота: ${enemyName} ×${targetCount}</strong>
            <span class="nps-row-sub">${statusText}</span>
          </div>
          <button class="nps-buy-btn" ${disabled ? "disabled" : ""}>${btnText}</button>
        `;

        row.querySelector("button").addEventListener("click", () => {
          if (progress === undefined) {
            player.quests[qId] = 0;
            addLog(
              `Взято задание у Ёрика: победить ${enemyName} (${targetCount} шт.).`,
            );
          } else if (typeof progress === "number" && progress >= targetCount) {
            player.quests[qId] = "done";
            player.gold += rewardGold;
            addLog(`Сдано задание Ёрику! Награда: +${rewardGold} золота.`);
          }
          saveProgress();
          renderUI();
          openNpsInteraction(npsKey, npsData);
        });

        npsModalBodyEl.appendChild(row);
      },
    );
  }

  npsModalEl.classList.remove("hidden");
}
function renderEquipment() {
  if (!player.equipment) {
    player.equipment = {
      slot1: null,
      slot2: null,
      slot4: null,
      slot5: null,
      slot6: [],
    };
  }

  const slotLabels = {
    slot1: "Слот 1 (оружие / посох)",
    slot2: "Слот 2 (щит / книга)",
    slot4: "Слот 4 (броня / мантия)",
    slot5: "Слот 5 (аксессуар)",
  };

  Object.entries(slotLabels).forEach(([slotKey, label]) => {
    const el = document.querySelector(`.equip-slot[data-slot="${slotKey}"]`);
    if (!el) return;
    const equippedKey = player.equipment[slotKey];
    el.textContent = `${label}: ${equippedKey ? getItemTitle(equippedKey) : "пусто"}`;
  });

  const slot6El = document.querySelector('.equip-slot[data-slot="slot6"]');
  if (slot6El) {
    const arts = Array.isArray(player.equipment.slot6)
      ? player.equipment.slot6
      : [];
    const names = arts.length > 0 ? arts.map(getItemTitle).join(", ") : "пусто";
    slot6El.textContent = `Слот 6 (артефакты ${arts.length}/2): ${names}`;
  }

  const invCount = Array.isArray(player.inventory)
    ? player.inventory.length
    : 0;
  if (openInventoryBtn) {
    openInventoryBtn.textContent = `Инвентарь (${invCount}/${INV_CAPACITY})`;
  }
}

function equipItemFromInventory(index) {
  const entry = player.inventory[index];
  if (!entry) return;
  const meta = findItemMeta(entry.key);
  if (!meta || !meta.expensesSlot) return;

  const slotNum = meta.expensesSlot;

  if (slotNum === 6) {
    if (!Array.isArray(player.equipment.slot6)) player.equipment.slot6 = [];
    if (player.equipment.slot6.length >= 2) {
      const oldArt = player.equipment.slot6.shift();
      addItemToInventory(oldArt, 1);
    }
    player.equipment.slot6.push(entry.key);
    removeOneFromInventory(index);
    addLog(`Надет артефакт: ${getItemTitle(entry.key)}.`);
  } else {
    const slotKey = `slot${slotNum}`;
    const prevKey = player.equipment[slotKey];
    if (prevKey) {
      addItemToInventory(prevKey, 1);
    }
    player.equipment[slotKey] = entry.key;
    removeOneFromInventory(index);
    addLog(`Надето: ${getItemTitle(entry.key)}.`);
  }

  saveProgress();
  renderUI();
  renderInventoryModal();
}

function useConsumableFromInventory(index) {
  const entry = player.inventory[index];
  if (!entry) return;
  const meta = findItemMeta(entry.key) || {};
  const effStats =
    typeof getBattleStats === "function" ? getBattleStats() : player;

  const healHp =
    meta.hpUp ||
    meta.heal ||
    (entry.key.includes("лечения") ||
    entry.key === "ягода" ||
    entry.key === "бинт"
      ? 25
      : 0);
  const healMp =
    meta.manaUp ||
    (entry.key.includes("маны") || entry.key === "святая_вода" ? 20 : 0);

  if (healHp > 0) {
    player.hp = Math.min(effStats.maxHp, player.hp + healHp);
  }
  if (healMp > 0) {
    player.mp = Math.min(effStats.maxMp, player.mp + healMp);
  }

  removeOneFromInventory(index);
  addLog(`Использовано: ${getItemTitle(entry.key)}.`);
  saveProgress();
  renderUI();
  renderInventoryModal();
}

function renderInventoryModal() {
  if (!Array.isArray(player.inventory)) player.inventory = [];
  inventoryGridEl.innerHTML = "";
  invSlotsCounterEl.textContent = `Занято: ${player.inventory.length} / ${INV_CAPACITY}`;

  for (let i = 0; i < INV_CAPACITY; i++) {
    const cell = document.createElement("div");
    const entry = player.inventory[i];

    if (entry) {
      cell.className = "inv-cell" + (selectedInvIndex === i ? " selected" : "");
      cell.innerHTML = `
        <span class="inv-cell-name">${getItemTitle(entry.key)}</span>
        ${entry.count > 1 ? `<span class="inv-cell-count">×${entry.count}</span>` : ""}
      `;
      cell.addEventListener("click", () => {
        selectedInvIndex = i;
        renderInventoryModal();
      });
    } else {
      cell.className = "inv-cell empty";
    }

    inventoryGridEl.appendChild(cell);
  }

  const selectedEntry =
    selectedInvIndex !== null ? player.inventory[selectedInvIndex] : null;
  if (!selectedEntry) {
    inventoryDetailsEl.innerHTML = `<span class="nps-row-sub">Выберите ячейку с предметом, чтобы надеть, использовать или продать.</span>`;
    return;
  }

  const meta = findItemMeta(selectedEntry.key) || {};
  const title = getItemTitle(selectedEntry.key);
  const isEquip = meta.expensesSlot && meta.expensesSlot >= 1;
  const isConsumable = meta.expensesSlot === 0;
  const sellPrice = typeof meta.selling === "number" ? meta.selling : null;
  const isSafeLoc = loc.list[player.location || "centre"]?.isSafe;

  inventoryDetailsEl.innerHTML = `
    <div class="nps-row-info">
      <strong>${title} (в наличии: ${selectedEntry.count})</strong>
      <span class="nps-row-sub">${meta.opis || (isEquip ? `Слот экипировки: ${meta.expensesSlot}` : "Предмет")}</span>
    </div>
    <div class="inv-details-actions">
      ${isEquip ? `<button id="inv-equip-btn" class="nps-buy-btn">Надеть</button>` : ""}
      ${isConsumable ? `<button id="inv-use-btn" class="nps-buy-btn">Использовать</button>` : ""}
      ${isSafeLoc && sellPrice !== null ? `<button id="inv-sell-btn" class="nps-close-btn">Продать (+${sellPrice} зол.)</button>` : ""}
    </div>
  `;

  const equipBtn = document.getElementById("inv-equip-btn");
  if (equipBtn) {
    equipBtn.addEventListener("click", () =>
      equipItemFromInventory(selectedInvIndex),
    );
  }

  const useBtn = document.getElementById("inv-use-btn");
  if (useBtn) {
    useBtn.addEventListener("click", () =>
      useConsumableFromInventory(selectedInvIndex),
    );
  }

  const sellBtn = document.getElementById("inv-sell-btn");
  if (sellBtn) {
    sellBtn.addEventListener("click", () => {
      player.gold += sellPrice;
      removeOneFromInventory(selectedInvIndex);
      addLog(`Продано: ${title} (+${sellPrice} зол.).`);
      saveProgress();
      renderUI();
      renderInventoryModal();
    });
  }
}
function renderTravelButtons(locData) {
  travelButtonsEl.innerHTML = "";
  travelButtonsEl.classList.remove("hidden");
  const exits = getConnectedLocations(locData);

  exits.forEach(([direction, targetKey]) => {
    const targetLoc = loc.list[targetKey];
    if (!targetLoc) return;

    const dirLabel = direction.charAt(0).toUpperCase() + direction.slice(1);
    const btn = document.createElement("button");
    btn.className = "travel-btn";
    btn.textContent = `${dirLabel}: ${targetLoc.name}`;

    btn.addEventListener("click", () => {
      travelTo(targetKey);
    });

    travelButtonsEl.appendChild(btn);
  });
}

function travelTo(targetKey) {
  const targetLoc = loc.list[targetKey];
  if (!targetLoc) return;

  player.prevLocation = player.location || "centre";
  player.location = targetKey;

  if (typeof battleState !== "undefined") {
    battleState.inBattle = false;
    battleState.enemies = [];
    if (typeof renderBattlefield === "function") {
      renderBattlefield();
    }
  }

  saveProgress();
  renderUI();
  addLog(`Вы перешли в: ${targetLoc.name}. ${targetLoc.opis}`);
}

function renderUI() {
  const eff = typeof getBattleStats === "function" ? getBattleStats() : player;

  heroNameEl.textContent = player.name;
  heroClassEl.textContent = player.class === "mage" ? "Маг" : "Мечник";

  const hpPercent = Math.max(0, Math.min(100, (player.hp / eff.maxHp) * 100));
  const mpPercent = Math.max(0, Math.min(100, (player.mp / eff.maxMp) * 100));
  hpFillEl.style.width = `${hpPercent}%`;
  hpTextEl.textContent = `${player.hp} / ${eff.maxHp}`;
  mpFillEl.style.width = `${mpPercent}%`;
  mpTextEl.textContent = `${player.mp} / ${eff.maxMp}`;

  document.getElementById("stat-level").textContent = player.level;
  document.getElementById("stat-xp").textContent = player.xp;
  document.getElementById("stat-atk").textContent = eff.atk;
  document.getElementById("stat-atk-mag").textContent = eff.atkMag;
  document.getElementById("stat-def").textContent = eff.def;
  document.getElementById("stat-def-mag").textContent = eff.defMag;
  document.getElementById("stat-gold").textContent = player.gold;

  playerSpriteEl.src = `/galere/${player.class}.png`;

  const currentLocKey = player.location || "centre";
  const currentLoc = loc.list[currentLocKey];

  arenaEl.style.backgroundImage = `url("/galere/${currentLocKey}.png")`;
  locationNameEl.textContent = currentLoc.name;

  const isBattleActive =
    typeof battleState !== "undefined" && battleState.inBattle;

  if (currentLoc.isSafe) {
    panelTitleEl.textContent = "Мирная зона — Действия и пути";
    enemiesDiamondEl.classList.add("hidden");
    actionsButtonsEl.classList.add("hidden");
    if (battleStartBoxEl) battleStartBoxEl.classList.add("hidden");
    renderTravelButtons(currentLoc);
  } else if (isBattleActive) {
    panelTitleEl.textContent = "Бой — Выбор хода";
    enemiesDiamondEl.classList.remove("hidden");
    actionsButtonsEl.classList.remove("hidden");
    travelButtonsEl.classList.add("hidden");
    if (battleStartBoxEl) battleStartBoxEl.classList.add("hidden");
  } else {
    panelTitleEl.textContent = "Опасная зона — Поиск врагов и пути";
    enemiesDiamondEl.classList.add("hidden");
    actionsButtonsEl.classList.add("hidden");
    if (battleStartBoxEl) battleStartBoxEl.classList.remove("hidden");
    renderTravelButtons(currentLoc);
  }

  renderEquipment();
  renderNpsButtons(currentLoc);
}

npsModalCloseBtn.addEventListener("click", () => {
  npsModalEl.classList.add("hidden");
});

openInventoryBtn.addEventListener("click", () => {
  selectedInvIndex = null;
  renderInventoryModal();
  inventoryModalEl.classList.remove("hidden");
});

inventoryModalCloseBtn.addEventListener("click", () => {
  inventoryModalEl.classList.add("hidden");
});

backMenuBtn.addEventListener("click", () => {
  saveProgress();
  window.location.href = "/";
});

if (startBattleBtn) {
  startBattleBtn.addEventListener("click", () => {
    if (typeof startBattleInLocation === "function") {
      startBattleInLocation();
    }
  });
}

document.querySelectorAll(".action-btn[data-action]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (typeof handleCombatAction === "function") {
      handleCombatAction(btn.dataset.action);
    }
  });
});

document.querySelectorAll(".enemy-spot").forEach((spot) => {
  spot.addEventListener("click", () => {
    const idx = Number(spot.dataset.enemyIndex);
    if (
      typeof battleState !== "undefined" &&
      battleState.enemies[idx] &&
      battleState.enemies[idx].hp > 0
    ) {
      battleState.selectedIndex = idx;
      if (typeof renderBattlefield === "function") {
        renderBattlefield();
      }
      addLog(
        `Цель: ${battleState.enemies[idx].name} (${battleState.enemies[idx].hp}/${battleState.enemies[idx].maxHp} HP)`,
      );
    }
  });
});

renderUI();
addLog(
  `Добро пожаловать, ${player.name}! Локация: ${locationNameEl.textContent}.`,
);
