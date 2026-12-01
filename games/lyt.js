const lyt = {
  // Оружие (влияет только на физ. атаку)
  weapons: {
    дубинка: {
      name: "Дубинка",
      expensesSlot: 1, // основная рука
      atk: 4,
      price: 10, // цена покупки
      selling: 5, // цена продажи
    },
    кинжал: {
      name: "Кинжал",
      expensesSlot: 1,
      atk: 6,
      price: 15,
      selling: 7,
    },
    меч: {
      name: "Меч",
      expensesSlot: 1,
      atk: 12,
      price: 25,
      selling: 12,
    },
    лук: {
      name: "Лук",
      expensesSlot: 1, // двуручное
      atk: 10,
      price: 25,
      selling: 12,
    },
    большой_меч: {
      name: "Большой меч",
      expensesSlot: 1, // двуручное
      atk: 20,
      price: 40,
      selling: 20,
    },
    тяжелый_меч: {
      name: "Тяжелый меч",
      expensesSlot: 1, // двуручное
      atk: 25,
      price: 50,
      selling: 25,
    },
    меч_смерти: {
      name: "Меч смерти",
      expensesSlot: 1, // двуручное
      atk: 40,
      price: null, // нельзя купить, только выбить
      selling: 40,
    },
  },

  // Магическое оружие, книги и аксессуары
  magic: {
    посох_ученика: {
      name: "Посох ученика",
      expensesSlot: 1,
      atk: 1,
      magicAtac: 6,
      expensesMana: 10,
      price: 25,
      selling: 12,
    },
    ученический_жезл: {
      name: "Ученический жезл",
      expensesSlot: 1,
      atk: 1,
      magicAtac: 7,
      expensesMana: 12,
      price: 30,
      selling: 15,
    },
    посох: {
      name: "Посох",
      expensesSlot: 1, // двуручное
      atk: 1,
      magicAtac: 10,
      expensesMana: 15,
      price: 40,
      selling: 20,
    },
    огненный_жезл: {
      name: "Огненный жезл",
      expensesSlot: 1,
      atk: 1,
      magicAtac: 15,
      expensesMana: 20,
      price: 70,
      selling: 35,
    },
    посох_старейшины: {
      name: "Посох старейшины",
      expensesSlot: 1,
      atk: 1,
      magicAtac: 25,
      expensesMana: 35,
      price: 120,
      selling: 60,
    },
    архимагический_посох: {
      name: "Архимагический посох",
      expensesSlot: 1,
      atk: 1,
      magicAtac: 40,
      expensesMana: 50,
      price: 300,
      selling: 150,
    },
    книга_чар1: {
      name: "Книга чар (Том I)",
      expensesSlot: 2,
      manaUp: 25,
      price: 150,
      selling: 75,
    },
    книга_чар2: {
      name: "Книга чар (Том II)",
      expensesSlot: 2,
      manaUp: 50,
      price: 187.5,
      selling: 94,
    },
    книга_чар3: {
      name: "Книга чар (Том III)",
      expensesSlot: 2,
      manaUp: 75,
      price: 225,
      selling: 112.5,
    },
    книга_чар4: {
      name: "Книга чар (Том IV)",
      expensesSlot: 2,
      manaUp: 100,
      price: 300,
      selling: 150,
    },
    аксессуар1: {
      name: "Аксессуар1",
      expensesSlot: 5,
      price: 200,
      selling: 100,
    },
  },
  arc: {
    браслет_новичка: {
      name: "Кожаный браслет",
      expensesSlot: 5,
      atk: 2,
      hpUp: 10,
      price: 60,
      selling: 30,
    },
    кольцо_силы: {
      name: "Кольцо грубой силы",
      expensesSlot: 5,
      atk: 4,
      price: 120,
      selling: 60,
    },
    амулет_стража: {
      name: "Амулет железного стража",
      expensesSlot: 5,
      def: 4,
      defMag: 2,
      price: 180,
      selling: 90,
    },
    медальон_берсерка: {
      name: "Медальон ярости",
      expensesSlot: 5,
      atk: 8,
      hpUp: 15,
      price: 250,
      selling: 125,
    },
    пояс_чемпиона: {
      name: "Пояс чемпиона арены",
      expensesSlot: 5,
      atk: 6,
      def: 3,
      hpUp: 30,
      price: 320,
      selling: 160,
    },
    талисман_искры: {
      name: "Талисман искры",
      expensesSlot: 5,
      magicAtac: 3,
      manaUp: 15,
      price: 65,
      selling: 32,
    },
    кольцо_ученика: {
      name: "Кольцо потока маны",
      expensesSlot: 5,
      manaUp: 30,
      defMag: 2,
      price: 120,
      selling: 60,
    },
    амулет_тайной_магии: {
      name: "Амулет тайной магии",
      expensesSlot: 5,
      magicAtac: 6,
      manaUp: 20,
      price: 200,
      selling: 100,
    },
    брошь_чародея: {
      name: "Брошь чародея",
      expensesSlot: 5,
      magicAtac: 8,
      defMag: 4,
      manaUp: 35,
      price: 270,
      selling: 135,
    },
    печать_архимага: {
      name: "Печать верховного мага",
      expensesSlot: 5,
      magicAtac: 10,
      manaUp: 50,
      defMag: 5,
      price: 350,
      selling: 175,
    },
  },
  // Нестабильные артефакты / Оверклоки (expensesSlot: 6, макс. 2 шт.)
  artifacts: {
    кровавая_мана: {
      name: "Осколок ядра Лича (Кровавая мана)",
      expensesSlot: 6,
      opis: "Макс. мана -100%, макс. HP +50%. Заклинания тратят здоровье вместо маны.",
      price: 600,
      selling: 300,
      modifiers: {
        manaMult: 0,
        maxHpMult: 1.5,
        bloodMagic: true,
      },
    },
    сердце_берсерка: {
      name: "Кипящее сердце Минотавра",
      expensesSlot: 6,
      opis: "Физ. атака +20, но твоя защита (физ. и маг.) падает до 0.",
      price: 500,
      selling: 250,
      modifiers: {
        atkAdd: 20,
        zeroDef: true,
        zeroDefMag: true,
      },
    },
    кубик_хаоса: {
      name: "Нестабильный кубик Хаоса",
      expensesSlot: 6,
      opis: "Множитель твоего урона скачет от -x0.5 (лечит врага!) до x3.0.",
      price: 700,
      selling: 350,
      passive: "chaos_roll",
    },
    печать_перегрузки: {
      name: "Печать перегрузки",
      expensesSlot: 6,
      opis: "Твои атаки бьют дважды за ход, но в конце хода ты теряешь 10% от макс. HP.",
      price: 640,
      selling: 320,
      passive: "double_strike_burn",
    },
    язык_мимика: {
      name: "Язык Мимика",
      expensesSlot: 6,
      opis: "Золота с врагов падает в 2.5 раза больше, но зелья лечения в бою не работают.",
      price: 560,
      selling: 280,
      modifiers: {
        goldMult: 2.5,
        noCombatHeal: true,
      },
    },
    реактор_маны: {
      name: "Перегретый реактор маны",
      expensesSlot: 6,
      opis: "Макс. мана +125, но при падении маны до 0 ты получаешь 25% урона от макс. HP.",
      price: 540,
      selling: 270,
      modifiers: {
        manaUp: 125,
      },
      passive: "mana_overload",
    },
  },

  // Броня и защита (включая магическую защиту defMag)
  armor: {
    деревяный_щит: {
      name: "Деревянный щит",
      expensesSlot: 2, // доп рука
      def: 1,
      defMag: 1,
      price: 20,
      selling: 10,
    },
    ржавый_щит: {
      name: "Ржавый щит",
      expensesSlot: 2,
      def: 4,
      defMag: 1,
      price: 35,
      selling: 17.5,
    },
    железный_щит: {
      name: "Железный щит",
      expensesSlot: 2,
      def: 8,
      defMag: 2,
      price: 45,
      selling: 22.5,
    },
    башенный_щит: {
      name: "Башенный щит",
      expensesSlot: 2,
      def: 15,
      defMag: 5,
      price: 90,
      selling: 45,
    },
    кожанка: {
      name: "Кожанка",
      expensesSlot: 4, // броня
      def: 2,
      defMag: 2,
      price: 25,
      selling: 12.5,
    },
    мантия_ученика: {
      name: "Мантия ученика",
      expensesSlot: 4,
      def: 1,
      defMag: 6,
      manaUp: 15,
      price: 40,
      selling: 20,
    },
    железная_броня: {
      name: "Железная броня",
      expensesSlot: 4,
      def: 6,
      defMag: 2,
      price: 60,
      selling: 30,
    },
    мантия_мага: {
      name: "Мантия боевого мага",
      expensesSlot: 4,
      def: 4,
      defMag: 13,
      manaUp: 35,
      price: 90,
      selling: 45,
    },
    титановая_броня: {
      name: "Титановая броня",
      expensesSlot: 4,
      def: 12,
      defMag: 5,
      price: 80,
      selling: 40,
    },
    тяжелый_доспех: {
      name: "Тяжелый доспех",
      expensesSlot: 4,
      def: 18,
      defMag: 8,
      price: 100,
      selling: 50,
    },
  },

  // Зелья и расходники
  potions: {
    ягода: {
      name: "Лесная ягода",
      expensesSlot: 0,
      healHp: 8,
      price: 3,
      selling: 1,
    },
    бинт: {
      name: "Бинт",
      expensesSlot: 0,
      healHp: 15,
      price: 4,
      selling: 2,
    },
    святая_вода: {
      name: "Святая вода",
      expensesSlot: 0,
      healHp: 30,
      healMana: 30,
      price: 20,
      selling: 10,
    },
    малое_зелье_лечения: {
      name: "Малое зелье лечения",
      expensesSlot: 0,
      healHp: 25,
      price: 5,
      selling: 2,
    },
    среднее_зелье_лечения: {
      name: "Среднее зелье лечения",
      expensesSlot: 0,
      healHp: 50,
      price: 15,
      selling: 7,
    },
    большое_зелье_лечения: {
      name: "Большое зелье лечения",
      expensesSlot: 0,
      healHp: 75,
      price: 30,
      selling: 15,
    },
    зелье_маны: {
      name: "Малое зелье маны",
      expensesSlot: 0,
      healMana: 25,
      price: 10,
      selling: 5,
    },
    зелье_маны_среднее: {
      name: "Среднее зелье маны",
      expensesSlot: 0,
      healMana: 50,
      price: 20,
      selling: 10,
    },
    зелье_маны_большое: {
      name: "Большое зелье маны",
      expensesSlot: 0,
      healMana: 85,
      price: 35,
      selling: 18,
    },
  },

  // Чистые ресурсы и хлам без боевых стат
  misc: {
    // --- ВАЛЮТА ---
    монета: {
      name: "Монета",
      price: null,
      selling: 1,
    },
    золото: {
      name: "Золото",
      price: null,
      selling: 10,
    },

    // --- ТРОФЕИ С МОНСТРОВ ---
    слизь: {
      name: "Слизь",
      price: null,
      selling: 2,
    },
    осколок_маны: {
      name: "Осколок маны",
      price: null,
      selling: 5,
    },
    ухо_гоблина: {
      name: "Ухо гоблина",
      price: null,
      selling: 6,
    },
    тотем_гоблинов: {
      name: "Тотем гоблинов",
      price: null,
      selling: 14,
    },
    чешуя_кобальта: {
      name: "Чешуя кобальта",
      price: null,
      selling: 10,
    },
    уголек: {
      name: "Уголек",
      price: null,
      selling: 4,
    },
    перо_гарпии: {
      name: "Перо гарпии",
      price: null,
      selling: 8,
    },
    кость: {
      name: "Кость",
      price: null,
      selling: 1,
    },
    орочий_амулет: {
      name: "Орочий амулет",
      price: null,
      selling: 15,
    },
    старый_дневник: {
      name: "Старый дневник",
      price: null,
      selling: 20,
    },
    драгоценность: {
      name: "Драгоценность",
      price: null,
      selling: 20,
    },
    сундук: {
      name: "Сундук",
      price: null,
      selling: 50,
    },
    рог_минотавра: {
      name: "Рог минотавра",
      price: null,
      selling: 30,
    },
    магическая_сфера: {
      name: "Магическая сфера",
      price: null,
      selling: 40,
    },

    // --- РЕСУРСЫ И НАХОДКИ В ЛОКАЦИЯХ ---
    палка: {
      name: "Палка",
      price: null,
      selling: 1,
    },
    камень: {
      name: "Камень",
      price: null,
      selling: 1,
    },
    обрывок_ткани: {
      name: "Обрывок ткани",
      price: null,
      selling: 2,
    },
    перо: {
      name: "Перо",
      price: null,
      selling: 2,
    },
    руда: {
      name: "Руда",
      price: null,
      selling: 8,
    },
    каска: {
      name: "Каска",
      price: null,
      selling: 8,
    },
    кирка: {
      name: "Кирка",
      price: null,
      selling: 10,
    },
    фонарь: {
      name: "Фонарь",
      price: null,
      selling: 12,
    },
    редкий_гриб: {
      name: "Редкий гриб",
      price: null,
      selling: 12,
    },
    древний_осколок: {
      name: "Древний осколок",
      price: null,
      selling: 18,
    },
    кристалл: {
      name: "Кристалл",
      price: null,
      selling: 35,
    },
  },
};
