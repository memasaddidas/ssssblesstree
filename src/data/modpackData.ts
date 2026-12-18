import { ChangelogRelease, ModCategory, ModEntry } from '../types/modpack';

export const SERVER_INFO = {
  projectName: 'Bless.tree',
  packName: 'Before Starfall',
  mcVersion: '1.20.1',
  loader: 'Forge',
  packVersion: 'v1.4.0',
  logoPath: './assets/aistudio/image__1__60aeb05a.png',
  pineconeUrl: 'https://elyprismlauncher.github.io',
  modpackDriveUrl: 'https://drive.google.com/drive/folders/1Jwv1EN70CXqRQpdTzdepMa6hi6TME1FO?usp=sharing',
  endpoints: [
    {
      id: 'moscow',
      region: 'МОСКВА',
      address: 'canfihasta.joinserver.xyz',
      accent: 'cyan' as const,
    },
    {
      id: 'anycast',
      region: 'ANYCAST',
      address: 'carcresolen.imba.land',
      accent: 'emerald' as const,
    },
    {
      id: 'europe',
      region: 'ЕВРОПА / HOST',
      address: 's32.joinserver.xyz:25799',
      accent: 'blue' as const,
    },
  ],
};

interface RawModSeed {
  name: string;
  category: ModCategory;
  summary: string;
}

const RAW_MODS: RawModSeed[] = [
  // #SPACE
  { name: 'Ad Astra', category: '#SPACE', summary: 'Ракеты, скафандры, кислородные станции и планеты Солнечной системы.' },
  { name: 'Ad Astra - Extra Additions', category: '#SPACE', summary: 'Дополнительные космические блоки, инструменты и контент для Ad Astra.' },
  { name: 'Ad Astra Extra', category: '#SPACE', summary: 'Расширение космических материалов и оборудования для экспедиций.' },
  { name: 'Ad Astra: Giselle Addon', category: '#SPACE', summary: 'Интеграция MekaSuit с кислородом, автозаправка ракет и утилиты.' },
  { name: 'Ad Astra: Rocketed', category: '#SPACE', summary: 'Новые ракетные модули и улучшенная механика межпланетных перелётов.' },
  { name: 'Botarium', category: '#SPACE', summary: 'Базовый энергетический и жидкостный API для космических механизмов.' },
  { name: 'starcatcher', category: '#SPACE', summary: 'Атмосферные звёздные события и тематические механики звездопада.' },

  // #TECH
  { name: 'Mekanism', category: '#TECH', summary: '5x переработка руд, химпроизводство, цифровая добыча и MekaSuit.' },
  { name: 'Mekanism: Generators', category: '#TECH', summary: 'Термоядерный и делящийся реакторы, турбины и солнечные панели.' },
  { name: 'Mekanism: Tools', category: '#TECH', summary: 'Универсальные мультитулы (Paxel) и броня из редких сплавов.' },
  { name: 'Flux Networks', category: '#TECH', summary: 'Беспроводная передача энергии между базами, планетами и инвентарём.' },
  { name: 'Refined Storage', category: '#TECH', summary: 'Цифровая сеть хранения ресурсов и автоматизированного крафта.' },
  { name: 'Refined Storage Addons', category: '#TECH', summary: 'Дополнительные беспроводные терминалы и крафт-модули для RS.' },
  { name: 'Storage Drawers', category: '#TECH', summary: 'Компактные настенные ящики для массового хранения руды и блоков.' },
  { name: 'Iron Chests: Restocked', category: '#TECH', summary: 'Вместительные металлические и кристальные сундуки с апгрейдами.' },
  { name: 'XNet', category: '#TECH', summary: 'Многоканальная кабельная логистика предметов, жидкостей и энергии.' },
  { name: 'RFToolsBase', category: '#TECH', summary: 'Базовые компоненты и сетевые инструменты для систем McJty.' },
  { name: 'Scannable', category: '#TECH', summary: 'Ручной сканер для поиска руд, мобов и скрытых структур.' },
  { name: 'Elevator Mod', category: '#TECH', summary: 'Быстрые телепортационные лифты между этажами базы.' },
  { name: 'TrashSlot', category: '#TECH', summary: 'Удобный слот утилизации лишнего мусора прямо в инвентаре.' },

  // #WORLD_MOBS
  { name: "Alex's Mobs", category: '#WORLD_MOBS', summary: 'Десятки новых уникальных существ, биомной фауны и дропа.' },
  { name: 'Terralith', category: '#WORLD_MOBS', summary: 'Масштабная переработка генерации рельефа и более 85 новых биомов.' },
  { name: 'Book of Dragons', category: '#WORLD_MOBS', summary: 'Драконьи существа, приручение, экипировка и тематический бестиарий.' },
  { name: 'Serene Seasons', category: '#WORLD_MOBS', summary: 'Смена времён года с изменением климата, листвы и роста культур.' },
  { name: 'Living Wind', category: '#WORLD_MOBS', summary: 'Атмосферные потоки ветра и динамическое поведение окружения.' },
  { name: 'Country Roads', category: '#WORLD_MOBS', summary: 'Живописные дороги, тропы и дорожные детали в генерации мира.' },
  { name: 'Lootr', category: '#WORLD_MOBS', summary: 'Индивидуальный лут в сундуках данжей для каждого игрока на сервере.' },
  { name: 'Gravestone Mod', category: '#WORLD_MOBS', summary: 'Надгробие с сохранёнными вещами и историей координат после смерти.' },
  { name: 'Waystones', category: '#WORLD_MOBS', summary: 'Обелиски быстрой телепортации между базами и точками интереса.' },
  { name: 'Scuba Gear', category: '#WORLD_MOBS', summary: 'Снаряжение для глубоководного исследования океанов.' },
  { name: 'Cliffhanger Hooks', category: '#WORLD_MOBS', summary: 'Крюки-кошки для быстрого подъёма по скалам и пещерам.' },
  { name: 'Tiny Takeover Backport', category: '#WORLD_MOBS', summary: 'Новые миниатюрные мобы и взаимодействия с миром.' },
  { name: "Youkais' Feasts", category: '#WORLD_MOBS', summary: 'Мифологические рецепты, духи и декоративные угощения.' },
  { name: "YUNG's Better Dungeons", category: '#WORLD_MOBS', summary: 'Полностью переработанные многоуровневые подземелья.' },
  { name: "YUNG's Better End Island", category: '#WORLD_MOBS', summary: 'Обновлённый центральный остров Энда и битва с драконом.' },
  { name: "YUNG's Better Jungle Temples", category: '#WORLD_MOBS', summary: 'Захватывающие храмы джунглей с головоломками и ловушками.' },
  { name: "YUNG's Better Mineshafts", category: '#WORLD_MOBS', summary: 'Реалистичные заброшенные шахты с вагонетками и рудными жилами.' },
  { name: "YUNG's Better Nether Fortresses", category: '#WORLD_MOBS', summary: 'Масштабные цитадели Незера с новыми залами и испытаниями.' },
  { name: "YUNG's Better Strongholds", category: '#WORLD_MOBS', summary: 'Огромные многоэтажные крепости с библиотеками и порталом.' },
  { name: "YUNG's Better Witch Huts", category: '#WORLD_MOBS', summary: 'Расширенные болотные хижины ведьм и тайники.' },
  { name: "YUNG's Bridges", category: '#WORLD_MOBS', summary: 'Естественные мосты через реки, каньоны и ущелья.' },
  { name: "Traveler's Titles", category: '#WORLD_MOBS', summary: 'Кинематографичные титры при входе в новые биомы и измерения.' },

  // #FOOD_DECOR
  { name: "Farmer's Delight", category: '#FOOD_DECOR', summary: 'Полноценная кулинария: плиты, котелки, разделочные доски и блюда.' },
  { name: "Farmer's Respite", category: '#FOOD_DECOR', summary: 'Выращивание чая, кофе и заваривание полезных напитков.' },
  { name: "Barbeque's Delight", category: '#FOOD_DECOR', summary: 'Гриль, шашлыки и готовка на открытом огне.' },
  { name: "Brewin' And Chewin'", category: '#FOOD_DECOR', summary: 'Бочки для ферментации сыров, напитков и выдержанных блюд.' },
  { name: "Chopper's Delight", category: '#FOOD_DECOR', summary: 'Дополнительные кулинарные инструменты и разделка продуктов.' },
  { name: "Dungeon's Delight", category: '#FOOD_DECOR', summary: 'Блюда из редких трофеев подземелий и монстров.' },
  { name: "End's Delight", category: '#FOOD_DECOR', summary: 'Экзотическая кухня из ресурсов измерения Энд.' },
  { name: 'Hands-On Delight', category: '#FOOD_DECOR', summary: 'Расширенное взаимодействие с готовкой и кухонными предметами.' },
  { name: 'Hands On Extras', category: '#FOOD_DECOR', summary: 'Дополнительные детали и рецепты для линейки Hands-On.' },
  { name: 'Hearth and Harvest', category: '#FOOD_DECOR', summary: 'Уютная фермерская эстетика, банки с припасами и урожай.' },
  { name: "Miner's Delight", category: '#FOOD_DECOR', summary: 'Походные блюда, пещерные деликатесы и удобные миски для шахтёров.' },
  { name: "My Nether's Delight", category: '#FOOD_DECOR', summary: 'Кулинария и фермерство из грибов и ресурсов Незера.' },
  { name: "Nether's Delight", category: '#FOOD_DECOR', summary: 'Огненные рецепты и готовка в адских условиях.' },
  { name: 'CookingForBlockheads', category: '#FOOD_DECOR', summary: 'Многоблочная кухня с авто-подбором ингредиентов для крафта еды.' },
  { name: 'Immersive Fishing', category: '#FOOD_DECOR', summary: 'Увлекательная мини-игра рыбалки и новые виды рыб.' },
  { name: 'Rechiseled', category: '#FOOD_DECOR', summary: 'Сотни резных декоративных вариаций строительных блоков.' },
  { name: 'Diorama', category: '#FOOD_DECOR', summary: 'Декоративные миниатюры и элементы оформления интерьера.' },
  { name: 'Afterwear', category: '#FOOD_DECOR', summary: 'Дополнительная одежда и стилистическая экипировка персонажа.' },
  { name: 'CosmeticArmorReworked', category: '#FOOD_DECOR', summary: 'Отдельные косметические слоты для внешнего вида брони.' },
  { name: 'Quick Skin', category: '#FOOD_DECOR', summary: 'Быстрое переключение и управление скинами прямо в игре.' },
  { name: "wd's Selling Bin", category: '#FOOD_DECOR', summary: 'Фермерский ящик для сбыта урожая и обмена ресурсов.' },
  { name: 'Block & Board', category: '#FOOD_DECOR', summary: 'Настольные игровые и декоративные блоки для базы.' },
  { name: 'Block Pack', category: '#FOOD_DECOR', summary: 'Набор новых строительных блоков для архитектуры.' },
  { name: 'Wishlist', category: '#FOOD_DECOR', summary: 'Удобное отслеживание нужных ресурсов для крафта и строительства.' },

  // #PERFORMANCE
  { name: 'Embeddium', category: '#PERFORMANCE', summary: 'Высокопроизводительный рендер чанков для максимального FPS.' },
  { name: 'Oculus', category: '#PERFORMANCE', summary: 'Поддержка шейдеров поверх движка Embeddium.' },
  { name: 'Ferrite Core', category: '#PERFORMANCE', summary: 'Оптимизация моделей блоков и существенное снижение расхода памяти.' },
  { name: 'ModernFix', category: '#PERFORMANCE', summary: 'Ускорение запуска игры и оптимизация кэшей клиента и сервера.' },
  { name: 'EntityCulling', category: '#PERFORMANCE', summary: 'Отключение рендера мобов и блок-сущностей, скрытых за стенами.' },
  { name: 'AI-Improvements', category: '#PERFORMANCE', summary: 'Оптимизация алгоритмов ИИ мобов для стабильного TPS сервера.' },
  { name: 'Clumps', category: '#PERFORMANCE', summary: 'Объединение сфер опыта в одну для устранения лагов при фарме.' },
  { name: 'FAUNA Engine', category: '#PERFORMANCE', summary: 'Оптимизация и улучшенный движок поведения фауны.' },
  { name: 'Sound Physics Remastered', category: '#PERFORMANCE', summary: 'Реалистичная акустика, эхо в пещерах и затухание звука.' },

  // #QOL_UI
  { name: 'Just Enough Items', category: '#QOL_UI', summary: 'Полный справочник рецептов крафта, переплавки и реакций.' },
  { name: 'Just Enough Resources', category: '#QOL_UI', summary: 'Показ шансов дропа с мобов, руд и лута в интерфейсе JEI.' },
  { name: 'Jade', category: '#QOL_UI', summary: 'Информационный HUD о блоках, запасах энергии и росте культур.' },
  { name: 'AppleSkin', category: '#QOL_UI', summary: 'Отображение насыщения и восстановления здоровья от еды.' },
  { name: "Traveler's Backpack", category: '#QOL_UI', summary: 'Рюкзаки с баками под жидкости, верстаком и спальником.' },
  { name: 'FTB Ultimine', category: '#QOL_UI', summary: 'Добыча целых жил руды и рубка деревьев одной кнопкой.' },
  { name: 'FTB Chunks', category: '#QOL_UI', summary: 'Приват территории, мини-карта и прогрузка чанков базы.' },
  { name: 'FTB Teams', category: '#QOL_UI', summary: 'Объединение друзей в команды для общего доступа к приватам и квестам.' },
  { name: 'Carry On', category: '#QOL_UI', summary: 'Перенос сундуков с лутом, механизмов и мобов в руках.' },
  { name: 'Effortless Building', category: '#QOL_UI', summary: 'Симметричное и быстрое строительство стен, сфер и линий.' },
  { name: 'Advancement Plaques', category: '#QOL_UI', summary: 'Стильные всплывающие уведомления о получении достижений.' },
  { name: 'Controlling', category: '#QOL_UI', summary: 'Удобный поиск по клавишам управления и фильтрация конфликтов.' },
  { name: 'Mouse Tweaks', category: '#QOL_UI', summary: 'Быстрое перемещение стаков и распределение предметов мышью.' },
  { name: 'Inventory Profiles Next', category: '#QOL_UI', summary: 'Автосортировка инвентаря, сундуков и автозамена инструментов.' },
  { name: 'Just Zoom', category: '#QOL_UI', summary: 'Плавный бинокль-зум по горячей клавише с колесом прокрутки.' },
  { name: 'Cinematic Interactions', category: '#QOL_UI', summary: 'Плавные кинематографичные анимации взаимодействий.' },
  { name: 'Punchy Moves', category: '#QOL_UI', summary: 'Более динамичные анимации атак и движений персонажа.' },
  { name: "Touch'n Motion", category: '#QOL_UI', summary: 'Тактильные визуальные отклики и плавность анимаций интерфейса.' },
  { name: 'Cuddle Together', category: '#QOL_UI', summary: 'Социальные анимации и милые взаимодействия между игроками.' },
  { name: 'Curios API', category: '#QOL_UI', summary: 'Дополнительные слоты аксессуаров, рюкзаков и космических модулей.' },
  { name: 'Studious Keybinds', category: '#QOL_UI', summary: 'Улучшенная логика и отображение привязок клавиш.' },
  { name: 'Fancy Tab Sections', category: '#QOL_UI', summary: 'Аккуратная организация вкладок творческого и игрового интерфейса.' },
  { name: 'Hourglass', category: '#QOL_UI', summary: 'Гибкая настройка длительности дня, ночи и перемотки сна.' },
  { name: 'Splattered', category: '#QOL_UI', summary: 'Визуальные эффекты частиц и динамики окружения.' },
  { name: 'Diegesis', category: '#QOL_UI', summary: 'Диегетические элементы интерфейса и погружения в мир.' },
  { name: 'Fragmentum', category: '#QOL_UI', summary: 'Улучшенные визуальные фрагменты и эффекты разрушения.' },

  // #LIBS
  { name: 'Architectury', category: '#LIBS', summary: 'Кроссплатформенная библиотека для работы модов FTB и аддонов.' },
  { name: 'Balm', category: '#LIBS', summary: 'Базовая библиотека для Waystones и CookingForBlockheads.' },
  { name: 'Bendy lib', category: '#LIBS', summary: 'Библиотека гибких скелетных анимаций игрока.' },
  { name: 'Citadel', category: '#LIBS', summary: "Ядро анимаций и структур данных для Alex's Mobs." },
  { name: 'CoroUtil', category: '#LIBS', summary: 'Утилитарный движок для погодных и игровых систем.' },
  { name: 'EMF Compat: Core', category: '#LIBS', summary: 'Модуль совместимости для кастомных моделей сущностей.' },
  { name: 'Entity Model Features', category: '#LIBS', summary: 'Поддержка кастомных моделей мобов (CEM) без сторонних костылей.' },
  { name: 'Entity Texture Features', category: '#LIBS', summary: 'Поддержка случайных и светящихся текстур мобов.' },
  { name: 'FTB Library', category: '#LIBS', summary: 'Общий интерфейс и API для всех модов линейки FTB.' },
  { name: 'Fusion', category: '#LIBS', summary: 'Библиотека объединённых текстур и рендера блоков.' },
  { name: 'GlitchCore', category: '#LIBS', summary: 'Ядро конфигурации и биомов для Serene Seasons.' },
  { name: 'Iceberg', category: '#LIBS', summary: 'Библиотека визуального рендера UI для Advancement Plaques.' },
  { name: 'Konkrete', category: '#LIBS', summary: 'Библиотека элементов интерфейса и фоновых утилит.' },
  { name: 'Kotlin for Forge', category: '#LIBS', summary: 'Среда выполнения языка Kotlin для модов на Forge.' },
  { name: 'McJtyLib', category: '#LIBS', summary: 'Общая библиотека для XNet и RFToolsBase.' },
  { name: 'MezzConfig', category: '#LIBS', summary: 'Модуль управления настройками для модов семейства JEI.' },
  { name: 'Player Animator', category: '#LIBS', summary: 'Движок воспроизведения пользовательских анимаций игрока.' },
  { name: 'Resourceful Lib', category: '#LIBS', summary: 'Базовая библиотека для Ad Astra и космических модулей.' },
  { name: 'Resourcefulconfig', category: '#LIBS', summary: 'Внутриигровой редактор конфигураций для Ad Astra.' },
  { name: 'RunicLib', category: '#LIBS', summary: 'Техническая библиотека совместимости и регистров.' },
  { name: 'Searchables', category: '#LIBS', summary: 'Библиотека быстрого поиска по спискам в меню (Controlling).' },
  { name: "SuperMartijn642's Config Library", category: '#LIBS', summary: 'Общая система конфигов для Rechiseled и аддонов.' },
  { name: "SuperMartijn642's Core Lib", category: '#LIBS', summary: 'Базовое ядро блоков и сетей для Rechiseled.' },
  { name: "YUNG's API", category: '#LIBS', summary: 'Общая библиотека генерации структур для всех модов YUNG.' },
  { name: 'YetAnotherConfigLib', category: '#LIBS', summary: 'Современная система настроек и экранов конфигурации.' },
  { name: 'gaboulibs', category: '#LIBS', summary: 'Вспомогательная библиотека для игровых модулей сборки.' },
  { name: 'libIPN', category: '#LIBS', summary: 'Ядро сортировки инвентаря для Inventory Profiles Next.' },
  { name: "wd's Tooltips Library", category: '#LIBS', summary: 'Библиотека стилизованных всплывающих подсказок предметов.' },
];

export const MODS_CATALOG: ModEntry[] = RAW_MODS.map((mod, idx) => ({
  id: `mod-${idx + 1}`,
  name: mod.name,
  category: mod.category,
  summary: mod.summary,
}));

export const INITIAL_CHANGELOG: ChangelogRelease[] = [
  {
    id: 'rel-140',
    version: 'v1.4.0',
    date: '2026-12-18',
    title: 'Релиз Before Starfall для сервера Bless.tree (130 модов)',
    added: [
      'Ad Astra + Extra Additions + Rocketed + Giselle Addon — полная космическая ветка',
      'Mekanism + Generators + Tools + XNet + Flux Networks — индустриальная энергетика',
      'Terralith + YUNG’s Better Dungeons / Strongholds / Fortresses — обновлённый мир',
      "Farmer's Delight + аддоны + Serene Seasons — кулинария и смена сезонов",
    ],
    removed: [],
    modified: [
      'Настроены три адреса подключения: Москва (canfihasta.joinserver.xyz), Anycast (carcresolen.imba.land) и Европа (s32.joinserver.xyz:25799)',
      'Собран оптимизированный рендер-стек: Embeddium + Oculus + EntityCulling + ModernFix',
    ],
  },
  {
    id: 'rel-130',
    version: 'v1.3.0',
    date: '2026-12-05',
    title: 'Баланс хранения и обновление анимаций персонажа',
    added: [
      'Refined Storage + Addons + Storage Drawers + Iron Chests: Restocked',
      'Cinematic Interactions + Punchy Moves + Sound Physics Remastered',
    ],
    removed: [
      {
        name: 'Performant',
        reason: 'Конфликтовал с ИИ новых существ из Alex’s Mobs; заменён на AI-Improvements',
      },
    ],
    modified: [
      'Lootr включён во всех данжах YUNG — у каждого игрока собственный лут в сундуках',
    ],
  },
];

export const SAMPLE_DIFF_PREV = `Ad Astra
Mekanism
Refined Storage
Embeddium
Performant
Terralith
Waystones`;

export const SAMPLE_DIFF_NEXT = `Ad Astra
Ad Astra: Rocketed
Mekanism
Mekanism: Generators
Refined Storage
Embeddium
Oculus
AI-Improvements
Terralith
Waystones`;
