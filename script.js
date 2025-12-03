// ===== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ =====
let currentUser = null;
let currentScreen = 'auth';
let waterIntake = 6;
let workoutHistory = [];
let currentWorkout = null;
let workouts = [];
let dailyActivity = {
    minutes: 45,
    calories: 320
};
let myMeals = [];
let screenHistory = [];
let diaryEntries = [];

// ===== 10 ДОМАШНИХ ТРЕНИРОВОК =====
const homeWorkouts = [
    {
        id: 'home1',
        name: '🏠 Утренняя зарядка',
        description: 'Легкая разминка на всё тело для пробуждения',
        type: 'home',
        duration: 15,
        calories: 100,
        difficulty: 'легко',
        exercises: [
            'Наклоны головы - 2 мин',
            'Вращения плечами - 2 мин',
            'Наклоны корпуса - 3 мин',
            'Приседания - 4 мин',
            'Растяжка - 4 мин'
        ]
    },
    {
        id: 'home2',
        name: '💪 Тренировка с весом тела',
        description: 'Без оборудования, максимум эффективности',
        type: 'home',
        duration: 30,
        calories: 250,
        difficulty: 'средне',
        exercises: [
            'Отжимания - 3 подхода по 15 раз',
            'Приседания - 3 подхода по 20 раз',
            'Планка - 3 подхода по 60 сек',
            'Выпады - 3 подхода по 12 раз на ногу',
            'Скручивания - 3 подхода по 20 раз'
        ]
    },
    {
        id: 'home3',
        name: '🧘‍♀️ Йога для начинающих',
        description: 'Расслабление, растяжка и укрепление тела',
        type: 'home',
        duration: 25,
        calories: 150,
        difficulty: 'легко',
        exercises: [
            'Поза горы (Тадасана) - 5 мин',
            'Поза дерева (Врикшасана) - 5 мин',
            'Поза воина (Вирабхадрасана) - 5 мин',
            'Поза ребенка (Баласана) - 5 мин',
            'Шавасана - 5 мин'
        ]
    },
    {
        id: 'home4',
        name: '🔥 HIIT тренировка',
        description: 'Интервальная тренировка высокой интенсивности',
        type: 'home',
        duration: 20,
        calories: 300,
        difficulty: 'тяжело',
        exercises: [
            'Берпи - 45 сек, отдых 15 сек',
            'Прыжки на месте - 45 сек, отдых 15 сек',
            'Скручивания - 45 сек, отдых 15 сек',
            'Альпинист - 45 сек, отдых 15 сек',
            'Повторить 4 круга'
        ]
    },
    {
        id: 'home5',
        name: '🦵 Тренировка ног',
        description: 'Укрепление ног и ягодиц без оборудования',
        type: 'home',
        duration: 35,
        calories: 280,
        difficulty: 'средне',
        exercises: [
            'Приседания с прыжком - 4x15',
            'Выпады назад - 3x12 на ногу',
            'Подъем на носки - 4x20',
            'Ягодичный мостик - 4x15',
            'Боковые выпады - 3x12 на сторону',
            'Растяжка - 7 мин'
        ]
    },
    {
        id: 'home6',
        name: '💪 Тренировка рук и груди',
        description: 'Укрепление верхней части тела дома',
        type: 'home',
        duration: 30,
        calories: 220,
        difficulty: 'средне',
        exercises: [
            'Отжимания широкие - 4x12',
            'Отжимания узкие - 3x10',
            'Обратные отжимания - 4x12',
            'Планка на прямых руках - 3x60 сек',
            'Отжимания с колен - 3x15'
        ]
    },
    {
        id: 'home7',
        name: '🏋️‍♂️ Круговая тренировка',
        description: '3 круга по 5 упражнений на всё тело',
        type: 'home',
        duration: 40,
        calories: 350,
        difficulty: 'тяжело',
        exercises: [
            'Приседания - 1 мин',
            'Отжимания - 1 мин',
            'Планка - 1 мин',
            'Берпи - 1 мин',
            'Скручивания - 1 мин',
            'Отдых - 1 мин между кругами'
        ]
    },
    {
        id: 'home8',
        name: '🧘‍♂️ Растяжка всего тела',
        description: 'Улучшение гибкости и подвижности суставов',
        type: 'home',
        duration: 20,
        calories: 120,
        difficulty: 'легко',
        exercises: [
            'Растяжка шеи - 4 мин',
            'Растяжка плеч - 4 мин',
            'Растяжка спины - 4 мин',
            'Растяжка ног - 4 мин',
            'Растяжка рук - 4 мин'
        ]
    },
    {
        id: 'home9',
        name: '⚡ Быстрая тренировка',
        description: '7 минут на все группы мышц для занятых',
        type: 'home',
        duration: 7,
        calories: 80,
        difficulty: 'легко',
        exercises: [
            'Прыжки - 30 сек',
            'Приседания - 30 сек',
            'Отжимания - 30 сек',
            'Скручивания - 30 сек',
            'Выпады - 30 сек',
            'Повторить 2 круга'
        ]
    },
    {
        id: 'home10',
        name: '🌙 Вечерняя расслабляющая',
        description: 'Снятие напряжения и подготовка ко сну',
        type: 'home',
        duration: 15,
        calories: 90,
        difficulty: 'легко',
        exercises: [
            'Дыхательные упражнения - 5 мин',
            'Мягкая растяжка - 5 мин',
            'Медитация - 5 мин'
        ]
    }
];

// ===== 10 ЗАЛЬНЫХ ТРЕНИРОВОК =====
const gymWorkouts = [
    {
        id: 'gym1',
        name: '🏋️‍♂️ Фулбади для начинающих',
        description: 'Базовая тренировка всего тела в зале',
        type: 'gym',
        duration: 60,
        calories: 400,
        difficulty: 'средне',
        exercises: [
            'Жим штанги лежа - 4x10',
            'Тяга верхнего блока - 4x10',
            'Приседания со штангой - 4x10',
            'Сгибания рук со штангой - 3x12',
            'Жим ногами - 4x10',
            'Гиперэкстензия - 3x15'
        ]
    },
    {
        id: 'gym2',
        name: '💪 Спина и бицепс',
        description: 'Проработка мышц спины и рук',
        type: 'gym',
        duration: 55,
        calories: 350,
        difficulty: 'средне',
        exercises: [
            'Становая тяга - 4x8',
            'Подтягивания - 4xмакс',
            'Тяга штанги в наклоне - 4x10',
            'Тяга гантели одной рукой - 3x12',
            'Сгибания рук со штангой - 4x10',
            'Молотки с гантелями - 3x12'
        ]
    },
    {
        id: 'gym3',
        name: '🦵 Ноги и плечи',
        description: 'Интенсивная проработка нижней части тела',
        type: 'gym',
        duration: 65,
        calories: 450,
        difficulty: 'тяжело',
        exercises: [
            'Приседания со штангой - 5x8',
            'Жим ногами - 4x10',
            'Разгибания ног - 3x15',
            'Сгибания ног - 3x15',
            'Жим штанги стоя - 4x10',
            'Махи гантелями в стороны - 3x15'
        ]
    },
    {
        id: 'gym4',
        name: '🏋️‍♀️ Грудь и трицепс',
        description: 'Укрепление грудных мышц и трицепсов',
        type: 'gym',
        duration: 50,
        calories: 320,
        difficulty: 'средне',
        exercises: [
            'Жим штанги на скамье - 4x10',
            'Жим гантелей на наклонной - 4x10',
            'Разводки гантелей - 3x12',
            'Французский жим - 3x12',
            'Отжимания на брусьях - 3xмакс',
            'Разгибания рук на блоке - 3x15'
        ]
    },
    {
        id: 'gym5',
        name: '🔥 Силовая тренировка',
        description: 'Работа с большими весами на силу',
        type: 'gym',
        duration: 70,
        calories: 500,
        difficulty: 'тяжело',
        exercises: [
            'Становая тяга - 5x5',
            'Приседания со штангой - 5x5',
            'Жим лежа - 5x5',
            'Армейский жим - 4x6',
            'Тяга штанги в наклоне - 4x6'
        ]
    },
    {
        id: 'gym6',
        name: '🏃‍♂️ Кардио + силовая',
        description: 'Комбинированная тренировка для выносливости',
        type: 'gym',
        duration: 45,
        calories: 380,
        difficulty: 'средне',
        exercises: [
            'Беговая дорожка - 10 мин',
            'Жим ногами - 4x12',
            'Гребной тренажер - 10 мин',
            'Тяга верхнего блока - 4x12',
            'Велотренажер - 10 мин',
            'Планка - 3x60 сек'
        ]
    },
    {
        id: 'gym7',
        name: '🧘‍♀️ Функциональный тренинг',
        description: 'Улучшение координации и функциональной силы',
        type: 'gym',
        duration: 40,
        calories: 300,
        difficulty: 'средне',
        exercises: [
            'Приседания с гирей - 4x12',
            'Турецкий подъем - 3x5 на сторону',
            'Махи гирей - 4x15',
            'Фермерская прогулка - 3x30 метров',
            'Бёрпи с гирей - 4x10'
        ]
    },
    {
        id: 'gym8',
        name: '💥 Взрывная сила',
        description: 'Развитие скоростно-силовых качеств',
        type: 'gym',
        duration: 35,
        calories: 280,
        difficulty: 'тяжело',
        exercises: [
            'Прыжки на тумбу - 4x8',
            'Рывок гири - 4x8',
            'Толчок гири - 4x8',
            'Плиометрические отжимания - 4x10',
            'Прыжки со скакалкой - 5x1 мин'
        ]
    },
    {
        id: 'gym9',
        name: '🏆 Профи сплит',
        description: 'Профессиональный подход к тренировкам',
        type: 'gym',
        duration: 80,
        calories: 550,
        difficulty: 'тяжело',
        exercises: [
            'Жим лежа - 5x5, 3x10',
            'Подтягивания - 5xмакс',
            'Приседания - 5x5, 3x10',
            'Жим стоя - 4x8',
            'Становая тяга - 3x5',
            'Подъемы на бицепс - 4x12'
        ]
    },
    {
        id: 'gym10',
        name: '🎯 Изолированная проработка',
        description: 'Детальная работа с отдельными группами мышц',
        type: 'gym',
        duration: 50,
        calories: 320,
        difficulty: 'средне',
        exercises: [
            'Разгибания ног - 4x15',
            'Сгибания ног - 4x15',
            'Разведение гантелей - 4x12',
            'Сведение в кроссовере - 4x12',
            'Подъемы на носки - 4x20',
            'Сгибания рук с гантелями - 4x12'
        ]
    }
];

// ===== КАРДИО ТРЕНИРОВКИ =====
const cardioWorkouts = [
    {
        id: 'cardio1',
        name: '🏃‍♂️ Интервальный бег',
        description: 'Чередование быстрого и медленного темпа',
        type: 'cardio',
        duration: 30,
        calories: 350,
        difficulty: 'средне',
        exercises: [
            'Разминка - 5 мин легкий бег',
            'Спринт - 1 мин (90% усилий)',
            'Восстановление - 2 мин (легкий бег)',
            'Повторить 8 циклов',
            'Заминка - 5 мин ходьба'
        ]
    },
    {
        id: 'cardio2',
        name: '🚴‍♀️ Велотренажер HIIT',
        description: 'Высокоинтенсивные интервалы на велосипеде',
        type: 'cardio',
        duration: 25,
        calories: 300,
        difficulty: 'тяжело',
        exercises: [
            'Разминка - 5 мин',
            'Спринт - 30 сек (макс усилия)',
            'Отдых - 90 сек (легкая нагрузка)',
            'Повторить 10 раз',
            'Заминка - 5 мин'
        ]
    },
    {
        id: 'cardio3',
        name: '🏊‍♂️ Плавательная тренировка',
        description: 'Аэробная нагрузка в бассейне',
        type: 'cardio',
        duration: 40,
        calories: 380,
        difficulty: 'средне',
        exercises: [
            'Разминка - 200м вольным стилем',
            'Основная часть - 10x50м с отдыхом 30 сек',
            'Заплыв на 200м - 2 раза',
            'Заминка - 100м на спине'
        ]
    }
];

// ===== ПОЛНОЕ НЕДЕЛЬНОЕ МЕНЮ =====
const weeklyMeals = {
    monday: {
        dayName: 'Понедельник',
        breakfast: {
            name: 'Овсяная каша с ягодами и орехами',
            calories: 350,
            description: 'Питательный завтрак с клетчаткой и антиоксидантами',
            time: '08:00',
            ingredients: 'Овсяные хлопья 50г, молоко 200мл, смесь ягод 100г, грецкие орехи 20г, мед 1 ч.л.',
            macros: 'Белки: 15г, Жиры: 12г, Углеводы: 58г',
            recipe: true
        },
        lunch: {
            name: 'Куриная грудка с гречкой и овощами',
            calories: 450,
            description: 'Белок для мышц и сложные углеводы для энергии',
            time: '13:00',
            ingredients: 'Куриная грудка 150г, гречка 100г, брокколи 100г, морковь 50г, оливковое масло 1 ст.л.',
            macros: 'Белки: 35г, Жиры: 10г, Углеводы: 45г',
            recipe: true
        },
        dinner: {
            name: 'Рыба с овощами на пару',
            calories: 400,
            description: 'Легкий ужин с омега-3 жирными кислотами',
            time: '19:00',
            ingredients: 'Филе лосося 150г, брокколи 100г, цветная капуста 100г, морковь 50г, лимон',
            macros: 'Белки: 30г, Жиры: 15г, Углеводы: 25г',
            recipe: true
        },
        snacks: [
            {
                name: 'Яблоко',
                calories: 80,
                time: '11:00',
                description: 'Фрукт с пектином'
            },
            {
                name: 'Йогурт натуральный',
                calories: 150,
                time: '17:00',
                description: 'Источник пробиотиков и белка'
            }
        ],
        totalCalories: 1030
    },
    tuesday: {
        dayName: 'Вторник',
        breakfast: {
            name: 'Творог с бананом и медом',
            calories: 320,
            description: 'Богатый белком завтрак для долгого насыщения',
            time: '08:00',
            ingredients: 'Творог 5% 150г, банан 1шт, мед 1 ч.л., грецкие орехи 20г',
            macros: 'Белки: 25г, Жиры: 8г, Углеводы: 35г',
            recipe: true
        },
        lunch: {
            name: 'Филе индейки с бурым рисом',
            calories: 420,
            description: 'Нежирное мясо с полезными углеводами',
            time: '13:00',
            ingredients: 'Филе индейки 150г, бурый рис 100г, стручковая фасоль 150г, лук, специи',
            macros: 'Белки: 32г, Жиры: 8г, Углеводы: 48г',
            recipe: true
        },
        dinner: {
            name: 'Омлет с овощами и сыром',
            calories: 380,
            description: 'Легкий белковый ужин',
            time: '19:00',
            ingredients: 'Яйца 3шт, помидоры 100г, шпинат 50г, сыр 30г, оливковое масло 1 ч.л.',
            macros: 'Белки: 28г, Жиры: 22г, Углеводы: 12г',
            recipe: true
        },
        snacks: [
            {
                name: 'Протеиновый батончик',
                calories: 180,
                time: '11:00',
                description: 'Быстрый перекус с высоким содержанием белка'
            },
            {
                name: 'Кефир 1%',
                calories: 120,
                time: '17:00',
                description: 'Кисломолочный напиток для пищеварения'
            }
        ],
        totalCalories: 1040
    },
    wednesday: {
        dayName: 'Среда',
        breakfast: {
            name: 'Смузи-боул с семенами чиа',
            calories: 300,
            description: 'Охлаждающий завтрак с суперфудами',
            time: '08:00',
            ingredients: 'Бананы 2шт, смесь ягод 150г, йогурт 100г, семена чиа 15г, мед 1 ч.л.',
            macros: 'Белки: 12г, Жиры: 8г, Углеводы: 52г',
            recipe: true
        },
        lunch: {
            name: 'Стейк из говядины с киноа',
            calories: 480,
            description: 'Богатое железом блюдо для энергии',
            time: '13:00',
            ingredients: 'Говяжий стейк 150г, киноа 100г, овощи на гриле 150г, оливковое масло',
            macros: 'Белки: 38г, Жиры: 18г, Углеводы: 42г',
            recipe: true
        },
        dinner: {
            name: 'Салат с тунцом и авокадо',
            calories: 350,
            description: 'Легкий ужин с полезными жирами',
            time: '19:00',
            ingredients: 'Тунец в собственном соку 150г, авокадо 1шт, листья салата, помидоры, оливковое масло',
            macros: 'Белки: 25г, Жиры: 20г, Углеводы: 15г',
            recipe: true
        },
        snacks: [
            {
                name: 'Горсть орехов',
                calories: 200,
                time: '11:00',
                description: 'Смесь грецких орехов и миндаля'
            },
            {
                name: 'Творожный сыр',
                calories: 100,
                time: '17:00',
                description: 'Нежирный творожный сыр'
            }
        ],
        totalCalories: 1030
    },
    thursday: {
        dayName: 'Четверг',
        breakfast: {
            name: 'Яичница с овощами',
            calories: 280,
            description: 'Быстрый и сытный завтрак',
            time: '08:00',
            ingredients: 'Яйца 3шт, болгарский перец 100г, лук 50г, помидоры 100г, оливковое масло 1 ч.л.',
            macros: 'Белки: 22г, Жиры: 15г, Углеводы: 18г',
            recipe: true
        },
        lunch: {
            name: 'Куриные котлеты с печеным картофелем',
            calories: 420,
            description: 'Домашние котлеты с гарниром',
            time: '13:00',
            ingredients: 'Куриный фарш 150г, картофель 200г, лук, специи, сметана 10% 20г',
            macros: 'Белки: 30г, Жиры: 12г, Углеводы: 48г',
            recipe: true
        },
        dinner: {
            name: 'Тушеные овощи с тофу',
            calories: 320,
            description: 'Вегетарианский ужин с растительным белком',
            time: '19:00',
            ingredients: 'Тофу 150г, кабачки 100г, баклажаны 100г, помидоры 150г, соевый соус',
            macros: 'Белки: 20г, Жиры: 10г, Углеводы: 32г',
            recipe: true
        },
        snacks: [
            {
                name: 'Апельсин',
                calories: 70,
                time: '11:00',
                description: 'Витамин C и клетчатка'
            },
            {
                name: 'Ряженка',
                calories: 130,
                time: '17:00',
                description: 'Традиционный кисломолочный напиток'
            }
        ],
        totalCalories: 1020
    },
    friday: {
        dayName: 'Пятница',
        breakfast: {
            name: 'Гречневая каша с молоком',
            calories: 310,
            description: 'Классический завтрак для энергии',
            time: '08:00',
            ingredients: 'Гречка 60г, молоко 200мл, сливочное масло 10г, мед 1 ч.л.',
            macros: 'Белки: 14г, Жиры: 10г, Углеводы: 46г',
            recipe: true
        },
        lunch: {
            name: 'Лосось со свежим салатом',
            calories: 460,
            description: 'Омега-3 и свежие овощи',
            time: '13:00',
            ingredients: 'Лосось 150г, помидоры 150г, огурцы 150г, листья салата, оливковое масло',
            macros: 'Белки: 32г, Жиры: 22г, Углеводы: 18г',
            recipe: true
        },
        dinner: {
            name: 'Куриный суп с овощами',
            calories: 290,
            description: 'Легкий и питательный суп',
            time: '19:00',
            ingredients: 'Куриное филе 100г, картофель 100г, морковь 50г, лук, зелень, вермишель 30г',
            macros: 'Белки: 25г, Жиры: 8г, Углеводы: 32г',
            recipe: true
        },
        snacks: [
            {
                name: 'Банан',
                calories: 105,
                time: '11:00',
                description: 'Быстрые углеводы и калий'
            },
            {
                name: 'Творог с ягодами',
                calories: 180,
                time: '17:00',
                description: 'Белок перед тренировкой'
            }
        ],
        totalCalories: 1045
    },
    saturday: {
        dayName: 'Суббота',
        breakfast: {
            name: 'Блины с творожной начинкой',
            calories: 380,
            description: 'Вкусный завтрак выходного дня',
            time: '09:00',
            ingredients: 'Мука 60г, яйца 2шт, молоко 150мл, творог 100г, сметана 20г',
            macros: 'Белки: 22г, Жиры: 12г, Углеводы: 48г',
            recipe: true
        },
        lunch: {
            name: 'Паста с морепродуктами',
            calories: 440,
            description: 'Итальянское блюдо с морепродуктами',
            time: '14:00',
            ingredients: 'Спагетти 100г, креветки 150г, томатный соус, чеснок, пармезан 20г',
            macros: 'Белки: 28г, Жиры: 10г, Углеводы: 58г',
            recipe: true
        },
        dinner: {
            name: 'Запеканка из кабачков с сыром',
            calories: 310,
            description: 'Легкая овощная запеканка',
            time: '19:00',
            ingredients: 'Кабачки 300г, сыр 50г, яйца 2шт, сметана 30г, мука 20г',
            macros: 'Белки: 18г, Жиры: 15г, Углеводы: 22г',
            recipe: true
        },
        snacks: [
            {
                name: 'Грейпфрут',
                calories: 60,
                time: '11:00',
                description: 'Низкокалорийный цитрус'
            },
            {
                name: 'Йогурт с мюсли',
                calories: 220,
                time: '17:00',
                description: 'Питательный перекус'
            }
        ],
        totalCalories: 1050
    },
    sunday: {
        dayName: 'Воскресенье',
        breakfast: {
            name: 'Сырники с ягодным соусом',
            calories: 350,
            description: 'Творожные сырники к воскресному завтраку',
            time: '09:00',
            ingredients: 'Творог 200г, яйца 1шт, мука 30г, ягоды 150г, мед 1 ст.л.',
            macros: 'Белки: 28г, Жиры: 10г, Углеводы: 42г',
            recipe: true
        },
        lunch: {
            name: 'Уха из речной рыбы',
            calories: 320,
            description: 'Традиционная русская уха',
            time: '14:00',
            ingredients: 'Речная рыба 200г, картофель 150г, морковь 50г, лук, зелень, лавровый лист',
            macros: 'Белки: 25г, Жиры: 8г, Углеводы: 35г',
            recipe: true
        },
        dinner: {
            name: 'Салат Цезарь с курицей',
            calories: 390,
            description: 'Классический салат с куриной грудкой',
            time: '19:00',
            ingredients: 'Куриная грудка 150г, салат Айсберг, сухарики 30г, соус Цезарь, пармезан 20г',
            macros: 'Белки: 35г, Жиры: 18г, Углеводы: 22г',
            recipe: true
        },
        snacks: [
            {
                name: 'Груша',
                calories: 85,
                time: '11:00',
                description: 'Сочный фрукт с клетчаткой'
            },
            {
                name: 'Кефир с отрубями',
                calories: 110,
                time: '17:00',
                description: 'Кисломолочный напиток для пищеварения'
            }
        ],
        totalCalories: 1055
    }
};

// ===== РЕЦЕПТЫ =====
const recipes = [
    {
        id: 1,
        name: '🥣 Овсяная каша с ягодами и орехами',
        calories: 350,
        time: '15 мин',
        difficulty: 'легко',
        ingredients: [
            'Овсяные хлопья - 50г',
            'Молоко 2.5% - 200мл',
            'Смесь замороженных ягод (малина, черника, клубника) - 100г',
            'Грецкие орехи - 20г',
            'Мед - 1 чайная ложка',
            'Щепотка соли'
        ],
        instructions: [
            'В небольшой кастрюле доведите молоко до кипения',
            'Добавьте овсяные хлопья и щепотку соли',
            'Уменьшите огонь и варите 5-7 минут, помешивая',
            'Добавьте замороженные ягоды и готовьте еще 2 минуты',
            'Снимите с огня, добавьте мед и измельченные орехи',
            'Подавайте теплым, можно украсить свежими ягодами'
        ],
        nutrition: {
            protein: '15г',
            carbs: '58г',
            fat: '12г'
        }
    },
    {
        id: 2,
        name: '🧀 Творог с бананом и медом',
        calories: 320,
        time: '5 мин',
        difficulty: 'легко',
        ingredients: [
            'Творог 5% - 150г',
            'Банан - 1 средний',
            'Мед - 1 чайная ложка',
            'Грецкие орехи - 20г',
            'Корица - по вкусу'
        ],
        instructions: [
            'Творог переложите в глубокую тарелку',
            'Банан нарежьте кружочками и добавьте к творогу',
            'Полейте медом и посыпьте корицей',
            'Орехи измельчите и посыпьте сверху',
            'Тщательно перемешайте перед употреблением'
        ],
        nutrition: {
            protein: '25г',
            carbs: '35г',
            fat: '8г'
        }
    },
    {
        id: 3,
        name: '🍗 Куриная грудка с гречкой и овощами',
        calories: 450,
        time: '40 мин',
        difficulty: 'средне',
        ingredients: [
            'Куриная грудка - 150г',
            'Гречка - 100г (сухой вес)',
            'Брокколи - 100г',
            'Морковь - 50г',
            'Лук репчатый - 1/2 шт',
            'Оливковое масло - 1 ст.л.',
            'Специи: соль, перец, паприка'
        ],
        instructions: [
            'Гречку промойте, залейте водой 1:2, варите 15-20 минут',
            'Куриную грудку нарежьте кубиками, посолите и поперчите',
            'Овощи нарежьте: брокколи разделите на соцветия, морковь нарежьте соломкой, лук полукольцами',
            'На разогретой сковороде с оливковым маслом обжарьте лук до прозрачности',
            'Добавьте морковь, обжаривайте 5 минут',
            'Добавьте курицу, жарьте до золотистой корочки',
            'В отдельной кастрюле отварите брокколи 5-7 минут',
            'Смешайте готовую гречку с курицей и овощами',
            'Подавайте с брокколи, украсив зеленью'
        ],
        nutrition: {
            protein: '35г',
            carbs: '45г',
            fat: '12г'
        }
    },
    {
        id: 4,
        name: '🐟 Рыба с овощами на пару',
        calories: 400,
        time: '25 мин',
        difficulty: 'легко',
        ingredients: [
            'Филе лосося - 150г',
            'Брокколи - 100г',
            'Цветная капуста - 100г',
            'Морковь - 50г',
            'Лимон - 1/2 шт',
            'Оливковое масло - 1 ч.л.',
            'Специи: соль, перец, укроп'
        ],
        instructions: [
            'Рыбу промойте, обсушите бумажным полотенцем',
            'Сбрызните лимонным соком, посолите и поперчите',
            'Овощи нарежьте на кусочки одинакового размера',
            'В пароварку уложите рыбу и овощи',
            'Готовьте на пару 15-20 минут до готовности рыбы',
            'Проверьте готовность: рыба должна легко разделяться на волокна',
            'Подавайте горячей, сбрызнув оливковым маслом и украсив укропом'
        ],
        nutrition: {
            protein: '30г',
            carbs: '25г',
            fat: '15г'
        }
    },
    {
        id: 5,
        name: '🥤 Смузи-боул с семенами чиа',
        calories: 300,
        time: '10 мин',
        difficulty: 'легко',
        ingredients: [
            'Бананы - 2 шт',
            'Смесь ягод (малина, черника, ежевика) - 150г',
            'Йогурт натуральный - 100г',
            'Семена чиа - 15г',
            'Мед - 1 ч.л.',
            'Гранола для украшения'
        ],
        instructions: [
            'Бананы нарежьте кусочками и заморозьте на 2 часа',
            'Замороженные бананы и ягоды поместите в блендер',
            'Добавьте йогурт и взбейте до однородной массы',
            'Семена чиа залейте 50 мл воды и оставьте на 10 минут',
            'Выложите смузи в миску, сверху добавьте набухшие семена чиа',
            'Полейте медом и посыпьте гранолой',
            'Подавайте сразу же'
        ],
        nutrition: {
            protein: '12г',
            carbs: '52г',
            fat: '8г'
        }
    },
    {
        id: 6,
        name: '🍳 Омлет с овощами и сыром',
        calories: 380,
        time: '15 мин',
        difficulty: 'легко',
        ingredients: [
            'Яйца - 3 шт',
            'Помидоры - 100г',
            'Болгарский перец - 1/2 шт',
            'Лук - 1/4 шт',
            'Сыр - 30г',
            'Оливковое масло - 1 ч.л.',
            'Специи: соль, перец'
        ],
        instructions: [
            'Овощи нарежьте кубиками',
            'Яйца взбейте вилкой с солью и перцем',
            'На разогретой сковороде обжарьте овощи 5 минут',
            'Залейте яйцами и готовьте на среднем огне',
            'Посыпьте сыром, накройте крышкой и готовьте еще 3 минуты',
            'Подавайте горячим'
        ],
        nutrition: {
            protein: '28г',
            carbs: '12г',
            fat: '22г'
        }
    }
];

// ===== ФУНКЦИИ АВТОРИЗАЦИИ =====
function showAuthTab(tab) {
    // Переключение вкладок
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    
    if (tab === 'login') {
        document.querySelector('.auth-tab:nth-child(1)').classList.add('active');
        document.getElementById('login-form').classList.add('active');
    } else {
        document.querySelector('.auth-tab:nth-child(2)').classList.add('active');
        document.getElementById('register-form').classList.add('active');
    }
}

function login() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        showNotification('Заполните все поля');
        return;
    }
    
    // Демо-пользователь
    if (email === 'demo@fitnesspro.ru' && password === '123456') {
        currentUser = {
            name: 'Алексей',
            email: email,
            age: 25,
            gender: 'male',
            goal: 'muscle_gain',
            weight: 75,
            height: 180,
            streak: 7
        };
        localStorage.setItem('fitnesspro_user', JSON.stringify(currentUser));
        showScreen('home');
        showNotification('Добро пожаловать, ' + currentUser.name + '! 💪');
        
        // Показать кнопку добавления блюда
        document.getElementById('add-meal-btn').style.display = 'flex';
        
        // Загрузить историю тренировок
        loadWorkoutHistory();
    } else {
        showNotification('Неверный email или пароль');
    }
}

function register() {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const age = document.getElementById('register-age').value;
    const gender = document.getElementById('register-gender').value;
    const goal = document.getElementById('register-goal').value;
    
    if (!name || !email || !password || !age || !gender || !goal) {
        showNotification('Заполните все поля');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Пароль должен содержать не менее 6 символов');
        return;
    }
    
    currentUser = {
        name: name,
        email: email,
        age: age,
        gender: gender,
        goal: goal,
        weight: null,
        height: null,
        streak: 0
    };
    
    localStorage.setItem('fitnesspro_user', JSON.stringify(currentUser));
    showAuthTab('login');
    showNotification('Регистрация успешна! Теперь войдите в систему 🎉');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('fitnesspro_user');
    showScreen('auth');
    showNotification('Вы вышли из системы');
    
    // Скрыть кнопку добавления блюда
    document.getElementById('add-meal-btn').style.display = 'none';
}

// ===== НАВИГАЦИЯ =====
function showScreen(screenId) {
    // Сохраняем текущий экран в историю
    if (currentScreen !== 'auth' && currentScreen !== screenId) {
        screenHistory.push(currentScreen);
        
        // Ограничиваем историю
        if (screenHistory.length > 10) {
            screenHistory = screenHistory.slice(-10);
        }
    }
    
    // Скрыть все экраны
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Показать нужный экран
    const screenElement = document.getElementById(screenId + '-screen');
    if (screenElement) {
        screenElement.classList.add('active');
        currentScreen = screenId;
    }
    
    // Обновить навигацию
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    if (screenId !== 'auth') {
        const navItem = document.querySelector(`.nav-item[onclick*="${screenId}"]`);
        if (navItem) {
            navItem.classList.add('active');
        }
    }
    
    // Обновить заголовок навигации
    updateNavHeader(screenId);
    
    // Обновить контент экрана
    switch(screenId) {
        case 'home':
            updateHomeScreen();
            break;
        case 'workouts':
            loadWorkoutsList('all');
            break;
        case 'nutrition':
            showNutritionTab('week');
            showDayMeals('monday');
            loadRecipes();
            loadMyMeals();
            break;
        case 'progress':
            updateProgressScreen();
            break;
        case 'profile':
            updateProfileScreen();
            break;
        case 'calculator':
            loadCalculationHistory();
            break;
    }
}

function updateNavHeader(screenId) {
    const titles = {
        'home': 'FitnessPro+',
        'workouts': 'Тренировки',
        'nutrition': 'Питание',
        'calculator': 'Калькулятор',
        'progress': 'Прогресс',
        'profile': 'Профиль',
        'auth': 'FitnessPro+'
    };
    
    document.getElementById('current-screen-title').textContent = titles[screenId] || 'FitnessPro+';
    
    // Показать/скрыть кнопку назад
    const backBtn = document.querySelector('.back-btn');
    if (screenHistory.length > 0 && screenId !== 'auth') {
        backBtn.style.display = 'flex';
    } else {
        backBtn.style.display = 'none';
    }
}

function goBack() {
    if (screenHistory.length > 0) {
        const previousScreen = screenHistory.pop();
        showScreen(previousScreen);
    }
}

// ===== ГЛАВНЫЙ ЭКРАН =====
function updateHomeScreen() {
    if (!currentUser) return;
    
    // Обновить имя пользователя
    document.getElementById('user-name').textContent = currentUser.name;
    document.getElementById('streak-count').textContent = '🔥' + (currentUser.streak || 0);
    
    // Обновить статистику
    document.getElementById('today-activity').textContent = dailyActivity.minutes;
    document.getElementById('today-calories').textContent = dailyActivity.calories;
    document.getElementById('today-water').textContent = waterIntake;
    
    // Обновить дату
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').textContent = now.toLocaleDateString('ru-RU', options);
    
    // Обновить водный баланс
    updateWaterDisplay();
    
    // Обновить сегодняшний план
    updateTodayPlan();
    
    // Обновить рекомендации
    updateRecommendedWorkouts();
}

function updateWaterDisplay() {
    const progress = (waterIntake / 8) * 100;
    document.getElementById('water-fill').style.width = `${progress}%`;
    document.getElementById('water-current').textContent = `${waterIntake} / 8 стаканов`;
}

function addWater(amount) {
    waterIntake += amount;
    if (waterIntake > 8) waterIntake = 8;
    updateWaterDisplay();
    localStorage.setItem('fitnesspro_water', waterIntake.toString());
    showNotification(`Выпито ${amount} стакана воды! 💧`);
}

function resetWater() {
    waterIntake = 0;
    updateWaterDisplay();
    localStorage.setItem('fitnesspro_water', waterIntake.toString());
    showNotification('Счетчик воды сброшен 🔄');
}

function updateTodayPlan() {
    const container = document.getElementById('today-plan');
    const today = new Date().getDay();
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayName = days[today];
    
    if (weeklyMeals[dayName]) {
        const meals = weeklyMeals[dayName];
        container.innerHTML = `
            <div class="meal-item">
                <div class="meal-time">
                    <i class="fas fa-sun"></i>
                    <span>${meals.breakfast.time} • ${meals.breakfast.name}</span>
                </div>
                <div class="meal-name">${meals.breakfast.name}</div>
                <div class="meal-description">${meals.breakfast.description}</div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                    <span class="meal-calories">${meals.breakfast.calories} ккал</span>
                    <button class="btn-small" onclick="showRecipe(${1})">
                        <i class="fas fa-book-open"></i> Рецепт
                    </button>
                </div>
            </div>
            
            <div class="meal-item">
                <div class="meal-time">
                    <i class="fas fa-utensils"></i>
                    <span>${meals.lunch.time} • ${meals.lunch.name}</span>
                </div>
                <div class="meal-name">${meals.lunch.name}</div>
                <div class="meal-description">${meals.lunch.description}</div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                    <span class="meal-calories">${meals.lunch.calories} ккал</span>
                    <button class="btn-small" onclick="showRecipe(${dayName === 'monday' ? 3 : 4})">
                        <i class="fas fa-book-open"></i> Рецепт
                    </button>
                </div>
            </div>
            
            <div class="meal-item">
                <div class="meal-time">
                    <i class="fas fa-moon"></i>
                    <span>${meals.dinner.time} • ${meals.dinner.name}</span>
                </div>
                <div class="meal-name">${meals.dinner.name}</div>
                <div class="meal-description">${meals.dinner.description}</div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                    <span class="meal-calories">${meals.dinner.calories} ккал</span>
                    <button class="btn-small" onclick="showRecipe(${dayName === 'tuesday' ? 6 : 4})">
                        <i class="fas fa-book-open"></i> Рецепт
                    </button>
                </div>
            </div>
            
            <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #f0f0f0;">
                <strong>Перекусы:</strong>
                ${meals.snacks.map(snack => `
                    <div style="margin-top: 8px; color: #666; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            ${snack.time} - ${snack.name} (${snack.calories} ккал)
                            <div style="font-size: 0.85em; color: #888;">${snack.description}</div>
                        </div>
                    </div>
                `).join('')}
                <div style="margin-top: 15px; font-weight: 600; color: #007AFF;">
                    Всего за день: ${meals.totalCalories} ккал
                </div>
            </div>
        `;
    } else {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">План питания на сегодня не доступен</p>';
    }
}

function updateRecommendedWorkouts() {
    const container = document.getElementById('recommended-workouts');
    const recommended = [...homeWorkouts.slice(0, 2), ...gymWorkouts.slice(0, 1)];
    
    container.innerHTML = recommended.map(workout => `
        <div class="recommendation-item" onclick="showWorkoutDetail('${workout.id}')">
            <div class="recommendation-info">
                <h3>${workout.name}</h3>
                <p>${workout.description}</p>
                <div style="display: flex; gap: 10px; margin-top: 5px; font-size: 0.85em; color: #666;">
                    <span>⏱ ${workout.duration} мин</span>
                    <span>🔥 ${workout.calories} ккал</span>
                    <span>${workout.difficulty}</span>
                </div>
            </div>
            <button class="btn-small" onclick="event.stopPropagation(); startWorkout('${workout.id}')">Начать</button>
        </div>
    `).join('');
}

// ===== ТРЕНИРОВКИ =====
function filterWorkouts(type) {
    // Обновить кнопки фильтров
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Загрузить соответствующие тренировки
    loadWorkoutsList(type);
}

function loadWorkoutsList(type = 'all') {
    const container = document.getElementById('workout-list');
    let filteredWorkouts = [];
    
    switch(type) {
        case 'home':
            filteredWorkouts = homeWorkouts;
            break;
        case 'gym':
            filteredWorkouts = gymWorkouts;
            break;
        case 'cardio':
            filteredWorkouts = cardioWorkouts;
            break;
        default:
            filteredWorkouts = [...homeWorkouts, ...gymWorkouts, ...cardioWorkouts];
    }
    
    if (filteredWorkouts.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">Тренировки не найдены</p>';
        return;
    }
    
    container.innerHTML = filteredWorkouts.map(workout => `
        <div class="workout-card" onclick="showWorkoutDetail('${workout.id}')">
            <h3>${workout.name}</h3>
            <p>${workout.description}</p>
            <div class="workout-stats">
                <div class="workout-stat">
                    <i class="fas fa-clock"></i>
                    ${workout.duration} мин
                </div>
                <div class="workout-stat">
                    <i class="fas fa-fire"></i>
                    ${workout.calories} ккал
                </div>
                <div class="workout-stat">
                    <i class="fas fa-signal"></i>
                    ${workout.difficulty}
                </div>
                <div class="workout-stat">
                    <i class="fas fa-dumbbell"></i>
                    ${workout.type === 'home' ? 'Дома' : workout.type === 'gym' ? 'Зал' : 'Кардио'}
                </div>
            </div>
            <div style="display: flex; gap: 10px; margin-top: 15px;">
                <button class="btn-primary" onclick="event.stopPropagation(); startWorkout('${workout.id}')">
                    Начать тренировку
                </button>
                <button class="btn-secondary" onclick="event.stopPropagation(); addToDiary('${workout.id}')">
                    <i class="fas fa-plus"></i> В дневник
                </button>
            </div>
        </div>
    `).join('');
}

function showWorkoutDetail(workoutId) {
    const allWorkouts = [...homeWorkouts, ...gymWorkouts, ...cardioWorkouts];
    const workout = allWorkouts.find(w => w.id === workoutId);
    
    if (!workout) {
        showNotification('Тренировка не найдена');
        return;
    }
    
    const modalHTML = `
        <div class="meal-form-container">
            <div class="meal-form">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h2 style="margin: 0;">${workout.name}</h2>
                    <button onclick="this.closest('.meal-form-container').remove()" 
                            style="background: none; border: none; font-size: 1.5em; cursor: pointer; color: #666;">×</button>
                </div>
                
                <p style="color: #666; margin-bottom: 20px;">${workout.description}</p>
                
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 25px;">
                    <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; text-align: center;">
                        <div style="font-size: 1.2em; font-weight: 700; color: #007AFF;">${workout.duration}</div>
                        <div style="color: #666; font-size: 0.9em;">минут</div>
                    </div>
                    <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; text-align: center;">
                        <div style="font-size: 1.2em; font-weight: 700; color: #4CD964;">${workout.calories}</div>
                        <div style="color: #666; font-size: 0.9em;">ккал</div>
                    </div>
                    <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; text-align: center;">
                        <div style="font-size: 1.2em; font-weight: 700; color: #FF9500;">${workout.difficulty}</div>
                        <div style="color: #666; font-size: 0.9em;">сложность</div>
                    </div>
                    <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; text-align: center;">
                        <div style="font-size: 1.2em; font-weight: 700; color: #FF3B30;">${workout.type === 'home' ? 'Дома' : workout.type === 'gym' ? 'Зал' : 'Кардио'}</div>
                        <div style="color: #666; font-size: 0.9em;">тип</div>
                    </div>
                </div>
                
                <h3 style="margin-bottom: 15px;">Упражнения:</h3>
                <div style="background: #f8f9fa; border-radius: 15px; padding: 20px;">
                    ${workout.exercises.map((exercise, index) => `
                        <div style="padding: 10px 0; ${index < workout.exercises.length - 1 ? 'border-bottom: 1px solid #e0e0e0;' : ''}">
                            <div style="display: flex; align-items: flex-start; gap: 10px;">
                                <span style="background: #007AFF; color: white; width: 25px; height: 25px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.9em; flex-shrink: 0;">${index + 1}</span>
                                <span>${exercise}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div style="margin-top: 25px; display: flex; gap: 15px;">
                    <button class="btn-primary" onclick="startWorkout('${workout.id}'); this.closest('.meal-form-container').remove()" style="flex: 1;">
                        Начать тренировку
                    </button>
                    <button class="btn-secondary" onclick="addToDiary('${workout.id}'); this.closest('.meal-form-container').remove()" style="flex: 1;">
                        <i class="fas fa-plus"></i> В дневник
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function loadWorkoutHistory() {
    const savedWorkouts = localStorage.getItem('fitnesspro_workouts');
    if (savedWorkouts) {
        workoutHistory = JSON.parse(savedWorkouts);
    }
}

function startWorkout(workoutId) {
    const allWorkouts = [...homeWorkouts, ...gymWorkouts, ...cardioWorkouts];
    const workout = allWorkouts.find(w => w.id === workoutId);
    
    if (!workout) {
        showNotification('Тренировка не найдена');
        return;
    }
    
    // Спросить про таймер
    const useTimer = confirm(`Начать тренировку "${workout.name}"?\n\nДлительность: ${workout.duration} мин\nКалории: ${workout.calories} ккал\n\nИспользовать таймер отдыха?`);
    
    if (useTimer && window.startWorkoutWithTimer) {
        startWorkoutWithTimer(workoutId);
    } else {
        // Простая запись тренировки без таймера
        const workoutRecord = {
            id: Date.now(),
            workoutId: workout.id,
            name: workout.name,
            duration: workout.duration,
            calories: workout.calories,
            date: new Date().toISOString(),
            type: workout.type
        };
        
        workoutHistory.push(workoutRecord);
        localStorage.setItem('fitnesspro_workouts', JSON.stringify(workoutHistory));
        
        // Увеличиваем активность
        dailyActivity.minutes += workout.duration;
        dailyActivity.calories += workout.calories;
        
        // Увеличиваем streak
        if (currentUser) {
            currentUser.streak = (currentUser.streak || 0) + 1;
            localStorage.setItem('fitnesspro_user', JSON.stringify(currentUser));
        }
        
        showNotification(`🎉 Тренировка "${workout.name}" завершена! Сожжено ${workout.calories} ккал`);
        
        // Обновляем главный экран
        updateHomeScreen();
        updateProgressScreen();
    }
}

function addToDiary(workoutId) {
    const allWorkouts = [...homeWorkouts, ...gymWorkouts, ...cardioWorkouts];
    const workout = allWorkouts.find(w => w.id === workoutId);
    
    if (!workout) {
        showNotification('Тренировка не найдена');
        return;
    }
    
    // Создаем дневниковую запись
    const diaryEntry = {
        id: Date.now(),
        workoutId: workout.id,
        workoutName: workout.name,
        duration: workout.duration,
        calories: workout.calories,
        type: workout.type,
        exercises: workout.exercises.join('\n'),
        date: new Date().toLocaleString('ru-RU'),
        notes: 'Добавлено из каталога тренировок'
    };
    
    // Загружаем существующие записи
    const existingEntries = JSON.parse(localStorage.getItem('fitnesspro_diary') || '[]');
    existingEntries.push(diaryEntry);
    
    // Сохраняем
    localStorage.setItem('fitnesspro_diary', JSON.stringify(existingEntries));
    
    showNotification('Тренировка добавлена в дневник! 📝');
}

// ===== ПИТАНИЕ И РЕЦЕПТЫ =====
function showNutritionTab(tab) {
    // Обновить вкладки
    document.querySelectorAll('.nutrition-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.nutrition-tab-content').forEach(c => c.classList.remove('active'));
    
    event.target.classList.add('active');
    
    let contentId;
    switch(tab) {
        case 'week': contentId = 'week-plan'; break;
        case 'recipes': contentId = 'recipes-tab'; break;
        case 'my-meals': contentId = 'my-meals'; break;
        case 'calculator': contentId = 'bju-calculator'; break;
    }
    
    if (contentId) {
        document.getElementById(contentId).classList.add('active');
    }
    
    if (tab === 'recipes') {
        loadRecipes();
    } else if (tab === 'my-meals') {
        loadMyMeals();
    }
}

function showDayMeals(day) {
    const container = document.getElementById('day-meals');
    const meals = weeklyMeals[day];
    
    if (!meals) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">Меню не найдено</p>';
        return;
    }
    
    // Обновить активную кнопку дня
    document.querySelectorAll('.day-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.day-btn[onclick*="${day}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Определяем рецепты для дня
    let breakfastRecipeId = 1; // Овсянка
    let lunchRecipeId = 3; // Курица с гречкой
    let dinnerRecipeId = 4; // Рыба
    
    switch(day) {
        case 'tuesday':
            breakfastRecipeId = 2; // Творог
            dinnerRecipeId = 6; // Омлет
            break;
        case 'wednesday':
            breakfastRecipeId = 5; // Смузи
            break;
    }
    
    container.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
            <h3 style="color: #007AFF; margin-bottom: 5px;">${meals.dayName}</h3>
            <div style="color: #666; font-size: 0.9em;">Всего: ${meals.totalCalories} ккал</div>
        </div>
        
        <div style="background: white; border-radius: 20px; padding: 25px; margin-bottom: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);">
            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px;">
                <div style="background: #FFC107; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.2em;">
                    <i class="fas fa-sun"></i>
                </div>
                <div>
                    <div style="font-weight: 600; color: #007AFF;">${meals.breakfast.time} • Завтрак</div>
                    <div style="font-size: 1.2em; font-weight: 700; margin-top: 5px;">${meals.breakfast.name}</div>
                </div>
            </div>
            <p style="color: #666; margin-bottom: 15px;">${meals.breakfast.description}</p>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; margin-bottom: 15px;">
                <div style="font-weight: 600; margin-bottom: 8px;">Ингредиенты:</div>
                <div style="color: #666; font-size: 0.9em;">${meals.breakfast.ingredients}</div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; gap: 15px;">
                    <span style="background: #4CD964; color: white; padding: 5px 12px; border-radius: 20px; font-size: 0.9em; font-weight: 600;">
                        ${meals.breakfast.calories} ккал
                    </span>
                    <span style="color: #666; font-size: 0.9em;">${meals.breakfast.macros}</span>
                </div>
                <div>
                    <button class="btn-small" onclick="showRecipe(${breakfastRecipeId})">
                        <i class="fas fa-book-open"></i> Рецепт
                    </button>
                </div>
            </div>
        </div>
        
        <div style="background: white; border-radius: 20px; padding: 25px; margin-bottom: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);">
            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px;">
                <div style="background: #4CAF50; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.2em;">
                    <i class="fas fa-utensils"></i>
                </div>
                <div>
                    <div style="font-weight: 600; color: #007AFF;">${meals.lunch.time} • Обед</div>
                    <div style="font-size: 1.2em; font-weight: 700; margin-top: 5px;">${meals.lunch.name}</div>
                </div>
            </div>
            <p style="color: #666; margin-bottom: 15px;">${meals.lunch.description}</p>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; margin-bottom: 15px;">
                <div style="font-weight: 600; margin-bottom: 8px;">Ингредиенты:</div>
                <div style="color: #666; font-size: 0.9em;">${meals.lunch.ingredients}</div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; gap: 15px;">
                    <span style="background: #4CD964; color: white; padding: 5px 12px; border-radius: 20px; font-size: 0.9em; font-weight: 600;">
                        ${meals.lunch.calories} ккал
                    </span>
                    <span style="color: #666; font-size: 0.9em;">${meals.lunch.macros}</span>
                </div>
                <div>
                    <button class="btn-small" onclick="showRecipe(${lunchRecipeId})">
                        <i class="fas fa-book-open"></i> Рецепт
                    </button>
                </div>
            </div>
        </div>
        
        <div style="background: white; border-radius: 20px; padding: 25px; margin-bottom: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);">
            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px;">
                <div style="background: #2196F3; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.2em;">
                    <i class="fas fa-moon"></i>
                </div>
                <div>
                    <div style="font-weight: 600; color: #007AFF;">${meals.dinner.time} • Ужин</div>
                    <div style="font-size: 1.2em; font-weight: 700; margin-top: 5px;">${meals.dinner.name}</div>
                </div>
            </div>
            <p style="color: #666; margin-bottom: 15px;">${meals.dinner.description}</p>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; margin-bottom: 15px;">
                <div style="font-weight: 600; margin-bottom: 8px;">Ингредиенты:</div>
                <div style="color: #666; font-size: 0.9em;">${meals.dinner.ingredients}</div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; gap: 15px;">
                    <span style="background: #4CD964; color: white; padding: 5px 12px; border-radius: 20px; font-size: 0.9em; font-weight: 600;">
                        ${meals.dinner.calories} ккал
                    </span>
                    <span style="color: #666; font-size: 0.9em;">${meals.dinner.macros}</span>
                </div>
                <div>
                    <button class="btn-small" onclick="showRecipe(${dinnerRecipeId})">
                        <i class="fas fa-book-open"></i> Рецепт
                    </button>
                </div>
            </div>
        </div>
        
        <div style="background: white; border-radius: 20px; padding: 25px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);">
            <h4 style="margin-bottom: 15px; color: #333;">
                <i class="fas fa-apple-alt"></i> Перекусы
            </h4>
            ${meals.snacks.map(snack => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; ${snack !== meals.snacks[meals.snacks.length - 1] ? 'border-bottom: 1px solid #f0f0f0;' : ''}">
                    <div>
                        <div style="font-weight: 600;">${snack.name}</div>
                        <div style="color: #666; font-size: 0.9em; margin-top: 5px;">${snack.time} • ${snack.description}</div>
                    </div>
                    <span style="background: #FF9500; color: white; padding: 5px 12px; border-radius: 20px; font-size: 0.9em; font-weight: 600;">
                        ${snack.calories} ккал
                    </span>
                </div>
            `).join('')}
        </div>
    `;
}

function loadRecipes() {
    const container = document.getElementById('recipes-list');
    if (!container) return;
    
    container.innerHTML = recipes.map(recipe => `
        <div class="recipe-card" onclick="showRecipe(${recipe.id})">
            <div class="recipe-card-header">
                <h3>${recipe.name}</h3>
                <span class="recipe-calories">${recipe.calories} ккал</span>
            </div>
            <div class="recipe-card-body">
                <p style="color: #666; margin-bottom: 15px;">
                    <i class="fas fa-clock" style="color: #007AFF;"></i> ${recipe.time} • 
                    <i class="fas fa-signal" style="color: #4CD964;"></i> ${recipe.difficulty}
                </p>
                <div style="color: #666; font-size: 0.9em;">
                    <div style="margin-bottom: 10px;"><strong>Основные ингредиенты:</strong></div>
                    <div>${recipe.ingredients.slice(0, 3).join(', ')}...</div>
                </div>
            </div>
            <div class="recipe-card-footer">
                <button class="btn-small">
                    <i class="fas fa-book-open"></i> Открыть рецепт
                </button>
            </div>
        </div>
    `).join('');
}

function showRecipe(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    
    if (!recipe) {
        showNotification('Рецепт не найден');
        return;
    }
    
    const modalHTML = `
        <div class="meal-form-container">
            <div class="meal-form">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h2 style="margin: 0;">${recipe.name}</h2>
                    <button onclick="this.closest('.meal-form-container').remove()" 
                            style="background: none; border: none; font-size: 1.5em; cursor: pointer; color: #666;">×</button>
                </div>
                
                <div class="recipe-meta" style="margin-bottom: 20px;">
                    <span><i class="fas fa-fire" style="color: #FF9500;"></i> ${recipe.calories} ккал</span>
                    <span><i class="fas fa-clock" style="color: #007AFF;"></i> ${recipe.time}</span>
                    <span><i class="fas fa-signal" style="color: #4CD964;"></i> ${recipe.difficulty}</span>
                </div>
                
                <div class="recipe-section">
                    <h3>Ингредиенты</h3>
                    <ul>
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="recipe-section">
                    <h3>Приготовление</h3>
                    <ol>
                        ${recipe.instructions.map((step, i) => `<li>${step}</li>`).join('')}
                    </ol>
                </div>
                
                <div class="recipe-section">
                    <h3>Пищевая ценность</h3>
                    <div class="recipe-nutrition">
                        <div class="nutrition-item nutrition-protein">
                            <div style="font-size: 1.5em; font-weight: 800;">${recipe.nutrition.protein}</div>
                            <div>Белки</div>
                        </div>
                        <div class="nutrition-item nutrition-carbs">
                            <div style="font-size: 1.5em; font-weight: 800;">${recipe.nutrition.carbs}</div>
                            <div>Углеводы</div>
                        </div>
                        <div class="nutrition-item nutrition-fat">
                            <div style="font-size: 1.5em; font-weight: 800;">${recipe.nutrition.fat}</div>
                            <div>Жиры</div>
                        </div>
                    </div>
                </div>
                
                <div style="margin-top: 30px; display: flex; gap: 15px;">
                    <button class="btn-secondary" onclick="this.closest('.meal-form-container').remove()">
                        Закрыть
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// ===== МОИ БЛЮДА =====
function showAddMealForm(editIndex = null) {
    const meal = editIndex !== null ? myMeals[editIndex] : null;
    
    const modalHTML = `
        <div class="meal-form-container">
            <div class="meal-form">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h2 style="margin: 0;">${meal ? 'Редактировать блюдо' : 'Добавить новое блюдо'}</h2>
                    <button onclick="this.closest('.meal-form-container').remove()" 
                            style="background: none; border: none; font-size: 1.5em; cursor: pointer; color: #666;">×</button>
                </div>
                
                <input type="text" id="meal-name" class="form-input" placeholder="Название блюда" value="${meal ? meal.name : ''}">
                
                <div class="form-row">
                    <input type="number" id="meal-calories" class="form-input" placeholder="Калории" value="${meal ? meal.calories : ''}">
                    <input type="number" id="meal-protein" class="form-input" placeholder="Белки (г)" value="${meal ? meal.protein : ''}">
                </div>
                
                <div class="form-row">
                    <input type="number" id="meal-carbs" class="form-input" placeholder="Углеводы (г)" value="${meal ? meal.carbs : ''}">
                    <input type="number" id="meal-fat" class="form-input" placeholder="Жиры (г)" value="${meal ? meal.fat : ''}">
                </div>
                
                <select id="meal-type" class="form-select">
                    <option value="">Тип приема пищи</option>
                    <option value="breakfast" ${meal && meal.type === 'breakfast' ? 'selected' : ''}>Завтрак</option>
                    <option value="lunch" ${meal && meal.type === 'lunch' ? 'selected' : ''}>Обед</option>
                    <option value="dinner" ${meal && meal.type === 'dinner' ? 'selected' : ''}>Ужин</option>
                    <option value="snack" ${meal && meal.type === 'snack' ? 'selected' : ''}>Перекус</option>
                </select>
                
                <textarea id="meal-ingredients" class="form-textarea" placeholder="Ингредиенты (каждый с новой строки)">${meal ? meal.ingredients : ''}</textarea>
                
                <textarea id="meal-instructions" class="form-textarea" placeholder="Инструкция приготовления (каждый шаг с новой строки)">${meal ? meal.instructions : ''}</textarea>
                
                <div style="display: flex; gap: 15px; margin-top: 25px;">
                    <button class="btn-primary" onclick="saveMeal(${editIndex !== null ? editIndex : 'null'})" style="flex: 1;">
                        ${meal ? 'Сохранить изменения' : 'Добавить блюдо'}
                    </button>
                    <button class="btn-secondary" onclick="this.closest('.meal-form-container').remove()" style="flex: 1;">
                        Отмена
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function saveMeal(editIndex) {
    const name = document.getElementById('meal-name').value;
    const calories = parseInt(document.getElementById('meal-calories').value) || 0;
    const protein = parseInt(document.getElementById('meal-protein').value) || 0;
    const carbs = parseInt(document.getElementById('meal-carbs').value) || 0;
    const fat = parseInt(document.getElementById('meal-fat').value) || 0;
    const type = document.getElementById('meal-type').value;
    const ingredients = document.getElementById('meal-ingredients').value;
    const instructions = document.getElementById('meal-instructions').value;
    
    if (!name || !type) {
        showNotification('Заполните обязательные поля');
        return;
    }
    
    const meal = {
        id: editIndex !== null ? myMeals[editIndex].id : Date.now(),
        name: name,
        calories: calories,
        protein: protein,
        carbs: carbs,
        fat: fat,
        type: type,
        ingredients: ingredients,
        instructions: instructions,
        date: new Date().toISOString()
    };
    
    if (editIndex !== null) {
        myMeals[editIndex] = meal;
        showNotification('Блюдо обновлено');
    } else {
        myMeals.push(meal);
        showNotification('Блюдо добавлено');
    }
    
    localStorage.setItem('fitnesspro_my_meals', JSON.stringify(myMeals));
    
    // Закрыть форму и обновить список
    const formContainer = document.querySelector('.meal-form-container');
    if (formContainer) {
        formContainer.remove();
    }
    loadMyMeals();
}

function loadMyMeals() {
    const savedMeals = localStorage.getItem('fitnesspro_my_meals');
    if (savedMeals) {
        myMeals = JSON.parse(savedMeals);
    }
    
    const container = document.getElementById('my-meals-list');
    if (!container) return;
    
    if (myMeals.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #666;">
                <i class="fas fa-utensils" style="font-size: 3em; margin-bottom: 20px; opacity: 0.3;"></i>
                <h3>У вас еще нет своих блюд</h3>
                <p>Добавьте свое первое блюдо!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = myMeals.map((meal, index) => `
        <div class="my-meal-card">
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div>
                    <h3 style="margin: 0 0 10px 0;">${meal.name}</h3>
                    <div style="color: #666; font-size: 0.9em; margin-bottom: 10px;">
                        <span><i class="fas fa-fire"></i> ${meal.calories} ккал</span> • 
                        <span style="background: ${meal.type === 'breakfast' ? '#FFC107' : meal.type === 'lunch' ? '#4CAF50' : meal.type === 'dinner' ? '#2196F3' : '#FF9800'}; 
                              color: white; padding: 2px 8px; border-radius: 10px; font-size: 0.8em;">
                            ${meal.type === 'breakfast' ? 'Завтрак' : meal.type === 'lunch' ? 'Обед' : meal.type === 'dinner' ? 'Ужин' : 'Перекус'}
                        </span>
                    </div>
                </div>
                <div style="background: #f8f9fa; padding: 5px 10px; border-radius: 8px; font-size: 0.9em; color: #666;">
                    ${meal.protein || 0}г / ${meal.carbs || 0}г / ${meal.fat || 0}г
                </div>
            </div>
            
            ${meal.ingredients ? `
                <div style="color: #666; font-size: 0.9em; margin-bottom: 15px;">
                    <strong>Ингредиенты:</strong> ${meal.ingredients.split('\n')[0].substring(0, 60)}...
                </div>
            ` : ''}
            
            <div class="meal-actions">
                <button class="meal-edit-btn" onclick="showAddMealForm(${index})">
                    <i class="fas fa-edit"></i> Редактировать
                </button>
                <button class="meal-delete-btn" onclick="deleteMeal(${index})">
                    <i class="fas fa-trash"></i> Удалить
                </button>
            </div>
        </div>
    `).join('');
}

function deleteMeal(index) {
    if (confirm('Удалить это блюдо?')) {
        myMeals.splice(index, 1);
        localStorage.setItem('fitnesspro_my_meals', JSON.stringify(myMeals));
        loadMyMeals();
        showNotification('Блюдо удалено');
    }
}

// ===== КАЛЬКУЛЯТОР КАЛОРИЙ =====
function selectGender(gender) {
    document.querySelectorAll('.gender-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function calculateCalories() {
    const gender = document.querySelector('.gender-btn.active').textContent === 'Мужчина' ? 'male' : 'female';
    const age = parseInt(document.getElementById('calc-age').value) || 25;
    const height = parseInt(document.getElementById('calc-height').value) || 175;
    const weight = parseInt(document.getElementById('calc-weight').value) || 70;
    const activity = parseFloat(document.getElementById('calc-activity').value) || 1.55;
    const goal = document.getElementById('calc-goal').value;
    
    if (!age || !height || !weight) {
        showNotification('Заполните все поля');
        return;
    }
    
    // Формула Миффлина-Сан Жеора
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    const tdee = Math.round(bmr * activity);
    let targetCalories;
    let explanation;
    
    if (goal === 'loss') {
        targetCalories = Math.round(tdee * 0.8); // Дефицит 20%
        explanation = 'Для похудения рекомендуется дефицит 20% от суточной нормы';
    } else if (goal === 'gain') {
        targetCalories = Math.round(tdee * 1.2); // Профицит 20%
        explanation = 'Для набора массы рекомендуется профицит 20% от суточной нормы';
    } else {
        targetCalories = tdee;
        explanation = 'Для поддержания веса придерживайтесь рассчитанной нормы';
    }
    
    const result = document.getElementById('calorie-result');
    result.innerHTML = `
        <h3 style="margin-bottom: 20px;">📊 Ваши результаты:</h3>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 25px;">
            <div style="background: #f8f9fa; padding: 20px; border-radius: 15px; text-align: center;">
                <div style="font-size: 2em; font-weight: 800; color: #007AFF;">${Math.round(bmr)}</div>
                <div style="color: #666; font-size: 0.9em; margin-top: 5px;">Основной обмен (BMR)</div>
            </div>
            <div style="background: #f8f9fa; padding: 20px; border-radius: 15px; text-align: center;">
                <div style="font-size: 2em; font-weight: 800; color: #007AFF;">${tdee}</div>
                <div style="color: #666; font-size: 0.9em; margin-top: 5px;">Суточная норма (TDEE)</div>
            </div>
        </div>
        
        <div style="background: linear-gradient(135deg, #007AFF 0%, #0056CC 100%); color: white; padding: 25px; border-radius: 15px; text-align: center; margin-bottom: 20px;">
            <div style="font-size: 2.5em; font-weight: 800; margin-bottom: 10px;">${targetCalories} ккал</div>
            <div style="font-size: 1.1em; opacity: 0.9;">Рекомендуемая суточная норма</div>
        </div>
        
        <p style="color: #666; margin-bottom: 15px;">${explanation}</p>
        
        <div style="background: #f8f9fa; padding: 15px; border-radius: 12px;">
            <div style="font-weight: 600; margin-bottom: 10px;">📈 Рекомендации по распределению:</div>
            <ul style="color: #666; padding-left: 20px;">
                <li>Завтрак: ${Math.round(targetCalories * 0.25)} ккал (25%)</li>
                <li>Обед: ${Math.round(targetCalories * 0.35)} ккал (35%)</li>
                <li>Ужин: ${Math.round(targetCalories * 0.25)} ккал (25%)</li>
                <li>Перекусы: ${Math.round(targetCalories * 0.15)} ккал (15%)</li>
            </ul>
        </div>
    `;
    result.style.display = 'block';
    
    // Сохраняем расчет в историю
    const history = JSON.parse(localStorage.getItem('fitnesspro_calorie_history') || '[]');
    history.unshift({
        date: new Date().toLocaleString('ru-RU'),
        age: age,
        height: height,
        weight: weight,
        gender: gender === 'male' ? 'Мужской' : 'Женский',
        activity: activity,
        goal: goal === 'loss' ? 'Похудение' : goal === 'gain' ? 'Набор массы' : 'Поддержание',
        bmr: Math.round(bmr),
        tdee: tdee,
        target: targetCalories
    });
    localStorage.setItem('fitnesspro_calorie_history', JSON.stringify(history.slice(0, 10)));
    
    // Обновляем историю на экране
    loadCalculationHistory();
    
    showNotification('Расчет калорий завершен! 🔥');
}

function loadCalculationHistory() {
    const container = document.getElementById('calculation-history');
    const history = JSON.parse(localStorage.getItem('fitnesspro_calorie_history') || '[]');
    
    if (history.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">История расчетов пуста</p>';
        return;
    }
    
    container.innerHTML = history.slice(0, 5).map(calc => `
        <div style="padding: 15px; border-bottom: 1px solid #f0f0f0; display: flex; justify-content: space-between; align-items: center;">
            <div>
                <div style="font-weight: 600;">${calc.date}</div>
                <div style="color: #666; font-size: 0.9em; margin-top: 5px;">
                    ${calc.gender}, ${calc.age} лет, ${calc.height} см, ${calc.weight} кг
                </div>
            </div>
            <div style="text-align: right;">
                <div style="font-weight: 700; color: #007AFF; font-size: 1.1em;">${calc.target} ккал</div>
                <div style="color: #666; font-size: 0.85em;">${calc.goal}</div>
            </div>
        </div>
    `).join('');
}

// ===== КАЛЬКУЛЯТОР БЖУ =====
function calculateBJU() {
    const calories = parseInt(document.getElementById('calories-input').value) || 2000;
    const goal = document.getElementById('bju-goal').value;
    
    let proteinRatio, fatRatio, carbRatio;
    let goalText = '';
    
    switch(goal) {
        case 'weight_loss':
            proteinRatio = 0.35;
            fatRatio = 0.25;
            carbRatio = 0.4;
            goalText = 'Похудение';
            break;
        case 'muscle_gain':
            proteinRatio = 0.40;
            fatRatio = 0.25;
            carbRatio = 0.35;
            goalText = 'Набор массы';
            break;
        default: // maintenance
            proteinRatio = 0.30;
            fatRatio = 0.30;
            carbRatio = 0.40;
            goalText = 'Поддержание веса';
    }
    
    const protein = Math.round((calories * proteinRatio) / 4);
    const fat = Math.round((calories * fatRatio) / 9);
    const carbs = Math.round((calories * carbRatio) / 4);
    
    const result = document.getElementById('bju-result');
    result.innerHTML = `
        <h4 style="margin-bottom: 15px;">📊 Норма БЖУ для ${goalText}:</h4>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-bottom: 20px;">
            <div style="background: #E8F5E9; padding: 20px; border-radius: 15px; text-align: center;">
                <div style="font-size: 1.8em; font-weight: 800; color: #4CAF50;">${protein}г</div>
                <div style="color: #666; font-size: 0.9em;">Белки</div>
                <div style="font-size: 0.8em; color: #666; margin-top: 5px;">${Math.round(proteinRatio * 100)}%</div>
            </div>
            <div style="background: #FFF3E0; padding: 20px; border-radius: 15px; text-align: center;">
                <div style="font-size: 1.8em; font-weight: 800; color: #FF9800;">${carbs}г</div>
                <div style="color: #666; font-size: 0.9em;">Углеводы</div>
                <div style="font-size: 0.8em; color: #666; margin-top: 5px;">${Math.round(carbRatio * 100)}%</div>
            </div>
            <div style="background: #FCE4EC; padding: 20px; border-radius: 15px; text-align: center;">
                <div style="font-size: 1.8em; font-weight: 800; color: #E91E63;">${fat}г</div>
                <div style="color: #666; font-size: 0.9em;">Жиры</div>
                <div style="font-size: 0.8em; color: #666; margin-top: 5px;">${Math.round(fatRatio * 100)}%</div>
            </div>
        </div>
        <p style="color: #666; font-size: 0.9em; text-align: center;">
            Рассчитано на ${calories} ккал в день<br>
            Соотношение: Белки ${Math.round(proteinRatio * 100)}% • Жиры ${Math.round(fatRatio * 100)}% • Углеводы ${Math.round(carbRatio * 100)}%
        </p>
    `;
    result.style.display = 'block';
    
    // Сохраняем расчет в историю
    const history = JSON.parse(localStorage.getItem('fitnesspro_bju_history') || '[]');
    history.unshift({
        date: new Date().toLocaleString('ru-RU'),
        calories: calories,
        protein: protein,
        carbs: carbs,
        fat: fat,
        goal: goalText
    });
    localStorage.setItem('fitnesspro_bju_history', JSON.stringify(history.slice(0, 10)));
    
    showNotification('Расчет БЖУ завершен! 📊');
}

// ===== ПРОГРЕСС =====
function updateProgressScreen() {
    // Обновить статистику
    const totalWorkouts = workoutHistory.length;
    const totalMinutes = workoutHistory.reduce((sum, record) => sum + (record.duration || 0), 0);
    const totalHours = Math.round(totalMinutes / 60);
    const totalCaloriesBurned = workoutHistory.reduce((sum, record) => sum + (record.calories || 0), 0);
    
    document.getElementById('total-workouts').textContent = totalWorkouts;
    document.getElementById('total-hours').textContent = totalHours;
    document.getElementById('total-calories-burned').textContent = totalCaloriesBurned;
    document.getElementById('current-streak').textContent = currentUser?.streak || 0;
    
    // Обновить график активности
    updateActivityChart();
    
    // Обновить достижения
    updateAchievements();
}

function updateActivityChart() {
    const container = document.getElementById('activity-chart');
    if (!container) return;
    
    // Генерируем демо-данные за последние 7 дней
    const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    const activities = [45, 60, 30, 75, 90, 45, 60]; // минуты активности
    const maxActivity = Math.max(...activities);
    
    container.innerHTML = days.map((day, index) => {
        const height = (activities[index] / maxActivity) * 100;
        return `
            <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%;">
                <div style="width: 70%; min-width: 20px; height: ${height}%; background: linear-gradient(to top, #007AFF, #0056CC); border-radius: 8px 8px 0 0; position: relative;">
                    <div style="position: absolute; top: -25px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.8); color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.8em; white-space: nowrap;">
                        ${activities[index]} мин
                    </div>
                </div>
                <div style="margin-top: 10px; font-size: 0.9em; color: #666;">${day}</div>
            </div>
        `;
    }).join('');
}

function updateAchievements() {
    const container = document.getElementById('achievement-list');
    if (!container) return;
    
    const achievements = [
        {
            id: 'first_workout',
            icon: '🎯',
            name: 'Первая тренировка',
            description: 'Выполните вашу первую тренировку',
            unlocked: workoutHistory.length > 0
        },
        {
            id: 'streak_3',
            icon: '🔥',
            name: '3 дня подряд',
            description: 'Тренируйтесь 3 дня подряд',
            unlocked: (currentUser?.streak || 0) >= 3
        },
        {
            id: 'streak_7',
            icon: '🏆',
            name: 'Неделя активности',
            description: 'Тренируйтесь 7 дней подряд',
            unlocked: (currentUser?.streak || 0) >= 7
        },
        {
            id: 'water_master',
            icon: '💧',
            name: 'Водный баланс',
            description: 'Выпейте 8 стаканов воды за день',
            unlocked: waterIntake >= 8
        },
        {
            id: 'cardio_master',
            icon: '🏃‍♂️',
            name: 'Кардио-мастер',
            description: 'Выполните 5 кардио тренировок',
            unlocked: workoutHistory.filter(w => w.type === 'cardio').length >= 5
        },
        {
            id: 'strength_master',
            icon: '💪',
            name: 'Силач',
            description: 'Выполните 10 силовых тренировок',
            unlocked: workoutHistory.filter(w => w.type === 'gym').length >= 10
        }
    ];
    
    container.innerHTML = achievements.map(ach => `
        <div class="achievement-item" style="opacity: ${ach.unlocked ? '1' : '0.6'};">
            <div class="achievement-icon">${ach.icon}</div>
            <div class="achievement-info">
                <h4>${ach.name}</h4>
                <p>${ach.description}</p>
            </div>
            <div class="achievement-status">
                ${ach.unlocked ? '✅' : '🔒'}
            </div>
        </div>
    `).join('');
}

// ===== ПРОФИЛЬ =====
function updateProfileScreen() {
    if (!currentUser) return;
    
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-initials').textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById('profile-age').textContent = currentUser.age + ' лет';
    document.getElementById('profile-gender').textContent = currentUser.gender === 'male' ? 'Мужской' : 'Женский';
    document.getElementById('profile-weight').textContent = currentUser.weight ? currentUser.weight + ' кг' : 'Не указан';
    document.getElementById('profile-height').textContent = currentUser.height ? currentUser.height + ' см' : 'Не указан';
    
    const goalText = {
        'weight_loss': 'Похудение',
        'muscle_gain': 'Набор массы',
        'maintenance': 'Поддержание формы'
    };
    document.getElementById('profile-goal').textContent = goalText[currentUser.goal] || 'Не указана';
}

function showEditProfile() {
    const modalHTML = `
        <div class="meal-form-container">
            <div class="meal-form">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h2 style="margin: 0;">Редактировать профиль</h2>
                    <button onclick="this.closest('.meal-form-container').remove()" 
                            style="background: none; border: none; font-size: 1.5em; cursor: pointer; color: #666;">×</button>
                </div>
                
                <input type="text" id="edit-name" class="form-input" placeholder="Имя" value="${currentUser.name}">
                <input type="email" id="edit-email" class="form-input" placeholder="Email" value="${currentUser.email}" readonly>
                
                <div class="form-row">
                    <input type="number" id="edit-age" class="form-input" placeholder="Возраст" value="${currentUser.age}">
                    <select id="edit-gender" class="form-select">
                        <option value="male" ${currentUser.gender === 'male' ? 'selected' : ''}>Мужской</option>
                        <option value="female" ${currentUser.gender === 'female' ? 'selected' : ''}>Женский</option>
                    </select>
                </div>
                
                <div class="form-row">
                    <input type="number" id="edit-weight" class="form-input" placeholder="Вес (кг)" value="${currentUser.weight || ''}">
                    <input type="number" id="edit-height" class="form-input" placeholder="Рост (см)" value="${currentUser.height || ''}">
                </div>
                
                <select id="edit-goal" class="form-select">
                    <option value="weight_loss" ${currentUser.goal === 'weight_loss' ? 'selected' : ''}>Похудение</option>
                    <option value="muscle_gain" ${currentUser.goal === 'muscle_gain' ? 'selected' : ''}>Набор массы</option>
                    <option value="maintenance" ${currentUser.goal === 'maintenance' ? 'selected' : ''}>Поддержание формы</option>
                </select>
                
                <button class="btn-primary" onclick="saveProfile()" style="width: 100%; margin-top: 20px;">
                    Сохранить изменения
                </button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function saveProfile() {
    const name = document.getElementById('edit-name').value;
    const age = parseInt(document.getElementById('edit-age').value);
    const gender = document.getElementById('edit-gender').value;
    const weight = parseInt(document.getElementById('edit-weight').value);
    const height = parseInt(document.getElementById('edit-height').value);
    const goal = document.getElementById('edit-goal').value;
    
    if (!name || !age || !gender) {
        showNotification('Заполните обязательные поля');
        return;
    }
    
    currentUser.name = name;
    currentUser.age = age;
    currentUser.gender = gender;
    currentUser.weight = weight;
    currentUser.height = height;
    currentUser.goal = goal;
    
    localStorage.setItem('fitnesspro_user', JSON.stringify(currentUser));
    
    const formContainer = document.querySelector('.meal-form-container');
    if (formContainer) {
        formContainer.remove();
    }
    updateProfileScreen();
    showNotification('Профиль обновлен ✅');
}

// ===== НАСТРОЙКИ =====
function showSettings() {
    const modal = document.getElementById('settings-modal');
    if (modal) {
        modal.style.display = 'block';
        
        // Загрузить текущие настройки
        const settings = JSON.parse(localStorage.getItem('fitnesspro_settings') || '{}');
        document.getElementById('rest-time').value = settings.restTime || 60;
        document.getElementById('auto-next').checked = settings.autoNext !== false;
        document.getElementById('sound-notifications').checked = settings.sound !== false;
        document.getElementById('vibration').checked = settings.vibration !== false;
    }
}

function closeSettings() {
    const modal = document.getElementById('settings-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function saveSettings() {
    const settings = {
        restTime: parseInt(document.getElementById('rest-time').value) || 60,
        autoNext: document.getElementById('auto-next').checked,
        sound: document.getElementById('sound-notifications').checked,
        vibration: document.getElementById('vibration').checked
    };
    
    localStorage.setItem('fitnesspro_settings', JSON.stringify(settings));
    closeSettings();
    showNotification('Настройки сохранены ✅');
    
    // Обновить таймер
    if (window.totalRestSeconds !== undefined) {
        window.totalRestSeconds = settings.restTime;
    }
}

// ===== УВЕДОМЛЕНИЯ =====
function showNotification(message) {
    const notification = document.getElementById('notification');
    if (!notification) {
        // Создать уведомление, если его нет
        const notif = document.createElement('div');
        notif.id = 'notification';
        notif.className = 'notification';
        document.body.appendChild(notif);
    }
    
    const notifElement = document.getElementById('notification');
    notifElement.textContent = message;
    notifElement.style.display = 'block';
    
    // Анимация появления
    notifElement.style.opacity = '1';
    notifElement.style.transform = 'translateY(0)';
    
    setTimeout(() => {
        notifElement.style.opacity = '0';
        notifElement.style.transform = 'translateY(20px)';
        setTimeout(() => {
            notifElement.style.display = 'none';
        }, 300);
    }, 3000);
}

// ===== ИНИЦИАЛИЗАЦИЯ =====
function initApp() {
    // Загружаем сохраненные данные
    const savedUser = localStorage.getItem('fitnesspro_user');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            showScreen('home');
            updateHomeScreen();
            
            // Показать кнопку добавления блюда
            const addBtn = document.getElementById('add-meal-btn');
            if (addBtn) {
                addBtn.style.display = 'flex';
            }
        } catch (e) {
            console.error('Ошибка загрузки пользователя:', e);
            showScreen('auth');
        }
    } else {
        showScreen('auth');
    }
    
    // Загружаем историю тренировок
    loadWorkoutHistory();
    
    // Загружаем водный баланс
    const savedWater = localStorage.getItem('fitnesspro_water');
    if (savedWater) {
        waterIntake = parseInt(savedWater);
    }
    
    // Загружаем пользовательские блюда
    const savedMeals = localStorage.getItem('fitnesspro_my_meals');
    if (savedMeals) {
        try {
            myMeals = JSON.parse(savedMeals);
        } catch (e) {
            console.error('Ошибка загрузки блюд:', e);
            myMeals = [];
        }
    }
    
    // Объединяем все тренировки
    workouts = [...homeWorkouts, ...gymWorkouts, ...cardioWorkouts];
    
    // Устанавливаем текущую дату
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        dateElement.textContent = now.toLocaleDateString('ru-RU', options);
    }
    
    // Инициализация настроек
    if (!localStorage.getItem('fitnesspro_settings')) {
        localStorage.setItem('fitnesspro_settings', JSON.stringify({
            restTime: 60,
            autoNext: true,
            sound: true,
            vibration: true
        }));
    }
    
    // Проверка офлайн режима
    checkConnection();
}

// Проверка соединения
function checkConnection() {
    if (!navigator.onLine) {
        showNotification('Вы в офлайн-режиме. Некоторые функции могут быть недоступны.');
    }
    
    window.addEventListener('offline', () => {
        showNotification('Соединение потеряно. Работаем в офлайн-режиме.');
    });
    
    window.addEventListener('online', () => {
        showNotification('Соединение восстановлено! ✅');
    });
}

// Инициализируем приложение при загрузке страницы
document.addEventListener('DOMContentLoaded', initApp);

// Обработка PWA установки
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.deferredPrompt = e;
    
    // Показать предложение установки через 5 секунд
    setTimeout(() => {
        if (window.deferredPrompt) {
            showNotification('Установите FitnessPro+ для лучшего опыта! 📱');
        }
    }, 5000);
});

// Экспортируем функции для таймера
window.startWorkout = startWorkout;
window.showWorkoutDetail = showWorkoutDetail;
window.showRecipe = showRecipe;