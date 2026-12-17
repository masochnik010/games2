const battleState = {
  enemies: [],
  selectedIndex: 0,
  defending: false,
  inBattle: false,
};

// Суммируем базовые статы героя + бонусы надетых вещей из lyt.js
function getBattleStats() {
  const stats = {
    maxHp: player.maxHp,
    maxMp: player.maxMp,
    atk: player.atk,
    atkMag: player.atkMag,
    def: player.def,
    defMag: player.defMag,
  };

  if (!player.equipment) return stats;

  const equippedKeys = [
    player.equipment.slot1,
    player.equipment.slot2,
    player.equipment.slot4,
    player.equipment.slot5,
    ...(Array.isArray(player.equipment.slot6) ? player.equipment.slot6 : []),
  ].filter(Boolean);

  equippedKeys.forEach((itemKey) => {
    const meta = findItemMeta(itemKey);
    if (!meta) return;

    if (typeof meta.atk === "number") stats.atk += meta.atk;
    if (typeof meta.magicAtac === "number") stats.atkMag += meta.magicAtac;
    if (typeof meta.manaUp === "number") stats.maxMp += meta.manaUp;
    if (typeof meta.def === "number") stats.def += meta.def;
    if (typeof meta.defMag === "number") stats.defMag += meta.defMag;

    if (meta.modifiers && typeof meta.modifiers === "object") {
      Object.entries(meta.modifiers).forEach(([k, val]) => {
        if (typeof stats[k] === "number" && typeof val === "number") {
          stats[k] += val;
        }
      });
    }
  });

  return stats;
}

// Спавн от 1 до 4 врагов текущей локации
function startBattleInLocation() {
  const locKey = player.location || "centre";
  const locData = loc.list[locKey];

  if (
    !locData ||
    locData.isSafe ||
    !Array.isArray(locData.enemies) ||
    locData.enemies.length === 0
  ) {
    addLog("В этой локации нет врагов.");
    return;
  }

  battleState.enemies = [];
  battleState.selectedIndex = 0;
  battleState.defending = false;

  const count = locData.isDungeon
    ? Math.floor(Math.random() * 2) + 3 // в данжах 3-4 врага
    : Math.floor(Math.random() * 3) + 1; // в обычных зонах 1-3 врага

  for (let i = 0; i < count; i++) {
    const enemyKey =
      locData.enemies[Math.floor(Math.random() * locData.enemies.length)];
    const proto = typeof vrag !== "undefined" ? vrag[enemyKey] : null;
    if (!proto) continue;

    const maxHp = proto.MaxHp || proto.hp || 30;
    battleState.enemies.push({
      key: enemyKey,
      name: proto.name || enemyKey,
      hp: maxHp,
      maxHp,
      atk: proto.atk || 0,
      atkMag: proto.atkMag || 0,
      def: proto.def || 0,
      defMag: proto.defMag || 0,
      xpDrop: proto.xpDrop || 0,
      drop: Array.isArray(proto.drop) ? proto.drop : [],
    });
  }

  battleState.inBattle = battleState.enemies.length > 0;
  renderBattlefield();
  renderUI();

  if (battleState.inBattle) {
    const names = battleState.enemies.map((e) => e.name).join(", ");
    addLog(
      `Начался бой! Противники (${battleState.enemies.length}): ${names}.`,
    );
  }
}

// Отрисовка 4 позиций врагов буквой Z на арене
function renderBattlefield() {
  const spots = document.querySelectorAll(".enemy-spot");

  spots.forEach((spot) => {
    const idx = Number(spot.dataset.enemyIndex);
    const enemy = battleState.enemies[idx];
    spot.innerHTML = "";

    if (!battleState.inBattle || !enemy || enemy.hp <= 0) {
      spot.classList.remove("selected");
      spot.style.visibility = "hidden";
      return;
    }

    spot.style.visibility = "visible";
    spot.classList.toggle("selected", idx === battleState.selectedIndex);

    const img = document.createElement("img");
    img.className = "unit-sprite";
    img.src = `/galere/${enemy.key}.png`;
    img.alt = enemy.name;
    img.title = `${enemy.name}: ${enemy.hp}/${enemy.maxHp} HP`;

    spot.appendChild(img);
  });
}

function getActiveTarget() {
  const current = battleState.enemies[battleState.selectedIndex];
  if (current && current.hp > 0) return current;

  const nextIdx = battleState.enemies.findIndex((e) => e && e.hp > 0);
  if (nextIdx === -1) return null;

  battleState.selectedIndex = nextIdx;
  return battleState.enemies[nextIdx];
}

function calcTurnDamage(atkValue, defValue) {
  const spread = 0.9 + Math.random() * 0.2;
  const crit = Math.random() < 0.12;
  const raw = (atkValue * spread - defValue * 0.5) * (crit ? 1.5 : 1);
  return {
    damage: Math.max(1, Math.round(raw)),
    crit,
  };
}

// Повышение уровня при наборе опыта
function grantBattleXp(amount) {
  player.xp += amount;
  let needXp = player.level * 25;
  const isMage = player.class === "mage";

  while (player.xp >= needXp) {
    player.xp -= needXp;
    player.level += 1;
    player.maxHp += isMage ? 12 : 20;
    player.maxMp += isMage ? 16 : 6;
    player.atk += isMage ? 1 : 3;
    player.atkMag += isMage ? 5 : 0;
    player.def += isMage ? 1 : 2;
    player.defMag += isMage ? 2 : 1;
    player.hp = player.maxHp;
    player.mp = player.maxMp;
    needXp = player.level * 25;
    addLog(
      `Уровень повышен до ${player.level}! HP и MP полностью восстановлены.`,
    );
  }
}

// Зачёт убийства в активные контракты Ёрика и выдача лута
function onEnemyDefeated(enemy) {
  addLog(`${enemy.name} повержен! (+${enemy.xpDrop} XP)`);
  grantBattleXp(enemy.xpDrop);

  // Обновляем квесты Ёрика
  if (player.quests && typeof nps !== "undefined" && nps.list?.yorick?.quests) {
    Object.entries(nps.list.yorick.quests).forEach(
      ([qId, [targetEnemyKey]]) => {
        if (
          targetEnemyKey === enemy.key &&
          typeof player.quests[qId] === "number"
        ) {
          player.quests[qId] += 1;
          addLog(`Прогресс контракта ${qId}: ${player.quests[qId]}.`);
        }
      },
    );
  }

  // Дроп предметов с врага
  enemy.drop.forEach((d) => {
    if (Math.random() * 100 <= (d.chance || 0)) {
      const qty = d.quantity || 1;
      if (addItemToInventory(d.items, qty)) {
        addLog(`Добыча: ${getItemTitle(d.items)} ×${qty}.`);
      }
    }
  });
}

// Откат игрока при смерти на 1 локацию назад и на 2 уровня вниз
function handlePlayerDeath() {
  battleState.inBattle = false;
  battleState.enemies = [];
  battleState.defending = false;

  // 1. Откат на 2 уровня (но не ниже 1 уровня)
  const dropLevels = Math.min(2, player.level - 1);
  if (dropLevels > 0) {
    const isMage = player.class === "mage";
    player.level -= dropLevels;
    player.xp = 0;
    player.maxHp = Math.max(
      isMage ? 80 : 130,
      player.maxHp - dropLevels * (isMage ? 12 : 20),
    );
    player.maxMp = Math.max(
      isMage ? 90 : 30,
      player.maxMp - dropLevels * (isMage ? 16 : 6),
    );
    player.atk = Math.max(
      isMage ? 4 : 14,
      player.atk - dropLevels * (isMage ? 1 : 3),
    );
    player.atkMag = Math.max(
      isMage ? 22 : 0,
      player.atkMag - dropLevels * (isMage ? 5 : 0),
    );
    player.def = Math.max(
      isMage ? 2 : 10,
      player.def - dropLevels * (isMage ? 1 : 2),
    );
    player.defMag = Math.max(
      isMage ? 8 : 4,
      player.defMag - dropLevels * (isMage ? 2 : 1),
    );
  }

  // 2. Откат на 1 локацию назад
  const currentLocKey = player.location || "centre";
  const currentLoc = loc.list[currentLocKey];
  let fallbackLoc = player.prevLocation;

  // Если предыдущая локация не записана — берём первый выход назад из текущей локации
  if (!fallbackLoc || fallbackLoc === currentLocKey || !loc.list[fallbackLoc]) {
    const exits =
      currentLoc && currentLoc.ex ? Object.values(currentLoc.ex) : [];
    fallbackLoc = exits[0] || "centre";
  }

  player.location = fallbackLoc;
  player.hp = Math.max(1, Math.round(player.maxHp * 0.5));
  player.mp = Math.round(player.maxMp * 0.5);

  addLog(
    `Вы погибли! Откат на ${dropLevels} ур. (текущий ур. ${player.level}) и возврат в «${loc.list[fallbackLoc].name}».`,
  );

  saveProgress();
  renderBattlefield();
  renderUI();
}

// Ответный ход врагов
function enemiesTurn() {
  const stats = getBattleStats();
  const defBonus = battleState.defending ? 1.6 : 1;

  battleState.enemies.forEach((enemy) => {
    if (!enemy || enemy.hp <= 0 || player.hp <= 0) return;

    const isMag = enemy.atkMag > enemy.atk;
    const rawAtk = isMag ? enemy.atkMag : enemy.atk;
    const targetDef = (isMag ? stats.defMag : stats.def) * defBonus;
    const { damage, crit } = calcTurnDamage(rawAtk, targetDef);

    player.hp = Math.max(0, player.hp - damage);
    addLog(
      `${enemy.name} бьёт (${isMag ? "магия" : "физ."}): -${damage} HP${crit ? " (крит!)" : ""}.`,
    );
  });

  battleState.defending = false;

  if (player.hp <= 0) {
    handlePlayerDeath();
    return;
  }

  saveProgress();
  renderBattlefield();
  renderUI();
}

// Ход игрока по кнопкам Атака / Магия / Защита
function handleCombatAction(action) {
  if (!battleState.inBattle) {
    addLog("Сначала нажмите «Искать врагов (В бой)»!");
    return;
  }

  const stats = getBattleStats();
  const target = getActiveTarget();
  if (!target) return;

  if (action === "attack") {
    const { damage, crit } = calcTurnDamage(stats.atk, target.def);
    target.hp = Math.max(0, target.hp - damage);
    addLog(
      `Вы ударили «${target.name}»: -${damage} HP${crit ? " (крит!)" : ""}.`,
    );
  } else if (action === "magic") {
    const mpCost = 10;
    if (stats.atkMag <= 0) {
      addLog(
        "У вашего класса нет магической атаки (нужен посох или класс Маг).",
      );
      return;
    }
    if (player.mp < mpCost) {
      addLog(`Не хватает маны! Нужно ${mpCost} MP.`);
      return;
    }
    player.mp -= mpCost;
    const { damage, crit } = calcTurnDamage(stats.atkMag, target.defMag);
    target.hp = Math.max(0, target.hp - damage);
    addLog(
      `Магический удар по «${target.name}»: -${damage} HP${crit ? " (крит!)" : ""}.`,
    );
  } else if (action === "defend") {
    battleState.defending = true;
    player.mp = Math.min(stats.maxMp, player.mp + 6);
    addLog("Вы встали в защиту (броня повышена на ход, +6 MP).");
  } else {
    return;
  }

  if (target.hp <= 0) {
    onEnemyDefeated(target);
  }

  // Проверяем, остались ли живые враги
  if (!getActiveTarget()) {
    battleState.inBattle = false;
    battleState.defending = false;
    addLog("Победа! Все враги в этом бою повержены.");
    saveProgress();
    renderBattlefield();
    renderUI();
    return;
  }

  enemiesTurn();
}
