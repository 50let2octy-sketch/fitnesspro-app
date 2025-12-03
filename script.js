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
window.homeWorkouts = [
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
window.gymWorkouts = [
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

// ===== 3 КАРДИО ТРЕНИРОВКИ =====
window.cardioWorkouts = [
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

// ===== ДНЕВНИК ТРЕНИРОВОК =====
function showDiaryScreen() {
    showScreen('diary');
    updateDiaryScreen();
}

function updateDiaryScreen() {
    const container = document.getElementById('diary-entries');
    if (!container) return;
    
    const entries = JSON.parse(localStorage.getItem('fitnesspro_diary') || '[]');
    
    if (entries.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-book"></i>
                <h3>Дневник тренировок пуст</h3>
                <p>Начните добавлять свои тренировки!</p>
                <button class="btn-primary" onclick="showScreen('workouts')" style="margin-top: 20px;">
                    <i class="fas fa-dumbbell"></i> Выбрать тренировку
                </button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = entries.map(entry => `
        <div class="diary-entry" onclick="showDiaryEntry(${entry.id})">
            <div class="diary-header">
                <div>
                    <h3>${entry.workoutName}</h3>
                    <div style="color: #666; font-size: 0.9em; margin-top: 5px;">
                        ${new Date(entry.date).toLocaleDateString('ru-RU', { 
                            weekday: 'short', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        })}
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 700; color: #007AFF; font-size: 1.1em;">${entry.calories} ккал</div>
                    <div style="color: #666; font-size: 0.85em;">${entry.duration} мин</div>
                </div>
            </div>
            <div class="diary-footer">
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    <span style="background: #E8F5E9; color: #4CAF50; padding: 4px 10px; border-radius: 12px; font-size: 0.85em;">
                        ${entry.type === 'home' ? 'Дома' : entry.type === 'gym' ? 'Зал' : 'Кардио'}
                    </span>
                    <span style="background: #E3F2FD; color: #2196F3; padding: 4px 10px; border-radius: 12px; font-size: 0.85em;">
                        ${entry.withTimer ? 'С таймером' : 'Без таймера'}
                    </span>
                </div>
                ${entry.notes ? `<div style="margin-top: 10px; color: #666; font-size: 0.9em;">${entry.notes}</div>` : ''}
            </div>
        </div>
    `).join('');
}

function showDiaryEntry(entryId) {
    const entries = JSON.parse(localStorage.getItem('fitnesspro_diary') || '[]');
    const entry = entries.find(e => e.id === entryId);
    
    if (!entry) return;
    
    const modalHTML = `
        <div class="meal-form-container">
            <div class="meal-form">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h2 style="margin: 0;">${entry.workoutName}</h2>
                    <button onclick="this.closest('.meal-form-container').remove()" 
                            style="background: none; border: none; font-size: 1.5em; cursor: pointer; color: #666;">×</button>
                </div>
                
                <div class="recipe-meta" style="margin-bottom: 20px;">
                    <span><i class="fas fa-clock" style="color: #007AFF;"></i> ${entry.duration} минут</span>
                    <span><i class="fas fa-fire" style="color: #FF9500;"></i> ${entry.calories} ккал</span>
                    <span><i class="fas fa-dumbbell" style="color: #4CAF50;"></i> ${entry.type === 'home' ? 'Домашняя' : entry.type === 'gym' ? 'Зальная' : 'Кардио'}</span>
                </div>
                
                <div style="color: #666; margin-bottom: 15px;">
                    <strong>Дата:</strong> ${new Date(entry.date).toLocaleString('ru-RU')}
                </div>
                
                ${entry.notes ? `
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; margin-bottom: 20px;">
                    <strong>Заметки:</strong> ${entry.notes}
                </div>
                ` : ''}
                
                <div class="recipe-section">
                    <h3>Упражнения</h3>
                    <div style="background: #f8f9fa; border-radius: 12px; padding: 15px;">
                        ${entry.exercises.split('\n').map((ex, i) => `
                            <div style="padding: 8px 0; ${i < entry.exercises.split('\n').length - 1 ? 'border-bottom: 1px solid #e0e0e0;' : ''}">
                                <div style="display: flex; align-items: flex-start; gap: 10px;">
                                    <span style="background: #007AFF; color: white; width: 25px; height: 25px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.9em; flex-shrink: 0;">${i + 1}</span>
                                    <span>${ex}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div style="margin-top: 30px; display: flex; gap: 15px;">
                    <button class="btn-primary" onclick="deleteDiaryEntry(${entry.id}); this.closest('.meal-form-container').remove()">
                        <i class="fas fa-trash"></i> Удалить запись
                    </button>
                    <button class="btn-secondary" onclick="this.closest('.meal-form-container').remove()">
                        Закрыть
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function deleteDiaryEntry(entryId) {
    if (!confirm('Удалить эту запись из дневника?')) return;
    
    let entries = JSON.parse(localStorage.getItem('fitnesspro_diary') || '[]');
    entries = entries.filter(e => e.id !== entryId);
    localStorage.setItem('fitnesspro_diary', JSON.stringify(entries));
    
    updateDiaryScreen();
    showNotification('Запись удалена из дневника');
}

function addManualDiaryEntry() {
    const modalHTML = `
        <div class="meal-form-container">
            <div class="meal-form">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h2 style="margin: 0;">Добавить тренировку в дневник</h2>
                    <button onclick="this.closest('.meal-form-container').remove()" 
                            style="background: none; border: none; font-size: 1.5em; cursor: pointer; color: #666;">×</button>
                </div>
                
                <input type="text" id="manual-workout-name" class="form-input" placeholder="Название тренировки">
                
                <div class="form-row">
                    <input type="number" id="manual-duration" class="form-input" placeholder="Длительность (мин)">
                    <input type="number" id="manual-calories" class="form-input" placeholder="Калории">
                </div>
                
                <select id="manual-type" class="form-select">
                    <option value="">Тип тренировки</option>
                    <option value="home">Домашняя</option>
                    <option value="gym">Зал</option>
                    <option value="cardio">Кардио</option>
                    <option value="other">Другое</option>
                </select>
                
                <textarea id="manual-exercises" class="form-textarea" placeholder="Упражнения (каждое с новой строки)"></textarea>
                
                <textarea id="manual-notes" class="form-textarea" placeholder="Заметки, комментарии"></textarea>
                
                <div style="display: flex; gap: 15px; margin-top: 25px;">
                    <button class="btn-primary" onclick="saveManualDiaryEntry()" style="flex: 1;">
                        Сохранить в дневник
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

function saveManualDiaryEntry() {
    const name = document.getElementById('manual-workout-name').value;
    const duration = parseInt(document.getElementById('manual-duration').value) || 0;
    const calories = parseInt(document.getElementById('manual-calories').value) || 0;
    const type = document.getElementById('manual-type').value;
    const exercises = document.getElementById('manual-exercises').value;
    const notes = document.getElementById('manual-notes').value;
    
    if (!name || !type) {
        showNotification('Заполните обязательные поля');
        return;
    }
    
    const entry = {
        id: Date.now(),
        workoutId: 'manual_' + Date.now(),
        workoutName: name,
        duration: duration,
        calories: calories,
        type: type,
        exercises: exercises,
        notes: notes,
        date: new Date().toISOString(),
        withTimer: false
    };
    
    let entries = JSON.parse(localStorage.getItem('fitnesspro_diary') || '[]');
    entries.push(entry);
    localStorage.setItem('fitnesspro_diary', JSON.stringify(entries));
    
    const formContainer = document.querySelector('.meal-form-container');
    if (formContainer) formContainer.remove();
    
    updateDiaryScreen();
    showNotification('Тренировка добавлена в дневник! 📝');
}

// ===== ФУНКЦИИ АВТОРИЗАЦИИ =====
function showAuthTab(tab) {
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
}

// ===== НАВИГАЦИЯ =====
function showScreen(screenId) {
    if (currentScreen !== 'auth' && currentScreen !== screenId) {
        screenHistory.push(currentScreen);
        if (screenHistory.length > 10) {
            screenHistory = screenHistory.slice(-10);
        }
    }
    
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    const screenElement = document.getElementById(screenId + '-screen');
    if (screenElement) {
        screenElement.classList.add('active');
        currentScreen = screenId;
    }
    
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    if (screenId !== 'auth') {
        const navItem = document.querySelector(`.nav-item[onclick*="${screenId}"]`);
        if (navItem) {
            navItem.classList.add('active');
        }
    }
    
    updateNavHeader(screenId);
    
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
        case 'diary':
            updateDiaryScreen();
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
        'diary': 'Дневник',
        'auth': 'FitnessPro+'
    };
    
    const titleElement = document.getElementById('current-screen-title');
    if (titleElement) {
        titleElement.textContent = titles[screenId] || 'FitnessPro+';
    }
    
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
        if (screenHistory.length > 0 && screenId !== 'auth') {
            backBtn.style.display = 'flex';
        } else {
            backBtn.style.display = 'none';
        }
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
    
    document.getElementById('user-name').textContent = currentUser.name;
    document.getElementById('streak-count').textContent = '🔥' + (currentUser.streak || 0);
    
    document.getElementById('today-activity').textContent = dailyActivity.minutes;
    document.getElementById('today-calories').textContent = dailyActivity.calories;
    document.getElementById('today-water').textContent = waterIntake;
    
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        dateElement.textContent = now.toLocaleDateString('ru-RU', options);
    }
    
    updateWaterDisplay();
    updateTodayPlan();
    updateRecommendedWorkouts();
}

function updateWaterDisplay() {
    const progress = (waterIntake / 8) * 100;
    const waterFill = document.getElementById('water-fill');
    const waterCurrent = document.getElementById('water-current');
    
    if (waterFill) waterFill.style.width = `${progress}%`;
    if (waterCurrent) waterCurrent.textContent = `${waterIntake} / 8 стаканов`;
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
    if (!container) return;
    
    const today = new Date().getDay();
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayName = days[today];
    
    if (weeklyMeals && weeklyMeals[dayName]) {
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
    if (!container) return;
    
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
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    loadWorkoutsList(type);
}

function loadWorkoutsList(type = 'all') {
    const container = document.getElementById('workout-list');
    if (!container) return;
    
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
        window.startWorkoutWithTimer(workoutId);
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
        
        // Также добавляем в дневник
        const diaryEntries = JSON.parse(localStorage.getItem('fitnesspro_diary') || '[]');
        diaryEntries.push({
            id: Date.now(),
            workoutId: workout.id,
            workoutName: workout.name,
            duration: workout.duration,
            calories: workout.calories,
            type: workout.type,
            exercises: workout.exercises.join('\n'),
            notes: 'Тренировка без таймера',
            date: new Date().toISOString(),
            withTimer: false
        });
        localStorage.setItem('fitnesspro_diary', JSON.stringify(diaryEntries));
        
        // Увеличиваем активность
        dailyActivity.minutes += workout.duration;
        dailyActivity.calories += workout.calories;
        
        // Увеличиваем streak
        if (currentUser) {
            currentUser.streak = (currentUser.streak || 0) + 1;
            localStorage.setItem('fitnesspro_user', JSON.stringify(currentUser));
        }
        
        showNotification(`🎉 Тренировка "${workout.name}" завершена! Сожжено ${workout.calories} ккал`);
        
        // Обновляем экраны
        updateHomeScreen();
        updateProgressScreen();
        updateDiaryScreen();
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
        date: new Date().toISOString(),
        notes: 'Добавлено из каталога тренировок',
        withTimer: false
    };
    
    // Загружаем существующие записи
    const existingEntries = JSON.parse(localStorage.getItem('fitnesspro_diary') || '[]');
    existingEntries.push(diaryEntry);
    
    // Сохраняем
    localStorage.setItem('fitnesspro_diary', JSON.stringify(existingEntries));
    
    showNotification('Тренировка добавлена в дневник! 📝');
    updateDiaryScreen();
}

// ===== ПИТАНИЕ И РЕЦЕПТЫ =====
// ... (остальные функции остаются как были, но добавьте в showNutritionTab обработку diary)
function showNutritionTab(tab) {
    document.querySelectorAll('.nutrition-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.nutrition-tab-content').forEach(c => c.classList.remove('active'));
    
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    let contentId;
    switch(tab) {
        case 'week': contentId = 'week-plan'; break;
        case 'recipes': contentId = 'recipes-tab'; break;
        case 'my-meals': contentId = 'my-meals'; break;
        case 'calculator': contentId = 'bju-calculator'; break;
        case 'diary': contentId = 'diary-tab'; break;
    }
    
    if (contentId) {
        const contentElement = document.getElementById(contentId);
        if (contentElement) {
            contentElement.classList.add('active');
        }
    }
    
    if (tab === 'recipes') {
        loadRecipes();
    } else if (tab === 'my-meals') {
        loadMyMeals();
    } else if (tab === 'diary') {
        updateDiaryScreen();
    }
}

// ===== УВЕДОМЛЕНИЯ =====
function showNotification(message) {
    // Создаем или получаем уведомление
    let notification = document.getElementById('notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        notification.className = 'notification';
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            left: 50%;
            transform: translateX(-50%) translateY(-20px);
            background: #333;
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            z-index: 10000;
            opacity: 0;
            transition: all 0.3s ease;
            max-width: 80%;
            text-align: center;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            font-weight: 500;
        `;
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.style.display = 'block';
    notification.style.opacity = '1';
    notification.style.transform = 'translateX(-50%) translateY(0)';
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(-50%) translateY(-20px)';
        setTimeout(() => {
            notification.style.display = 'none';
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

// Экспортируем функции
window.startWorkout = startWorkout;
window.showWorkoutDetail = showWorkoutDetail;
window.showRecipe = showRecipe;
window.updateDiaryScreen = updateDiaryScreen;
window.showDiaryScreen = showDiaryScreen;