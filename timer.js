// ===== ТАЙМЕР ТРЕНИРОВКИ =====
let timerInterval = null;
let timerSeconds = 0;
let currentExerciseIndex = 0;
let currentWorkoutData = null;
let isRestTime = false;
let restSeconds = 0;
let totalRestSeconds = 60; // 60 секунд отдыха по умолчанию

// Показать таймер
function showTimer(workoutData) {
    currentWorkoutData = workoutData;
    currentExerciseIndex = 0;
    isRestTime = false;
    timerSeconds = 0;
    restSeconds = 0;
    
    document.getElementById('timer-workout-name').textContent = workoutData.name;
    document.getElementById('workout-timer').style.display = 'block';
    
    // Загрузить настройки
    const settings = JSON.parse(localStorage.getItem('fitnesspro_settings') || '{}');
    totalRestSeconds = settings.restTime || 60;
    
    // Начать первый подход
    startExerciseTimer();
    
    // Прокрутка к таймеру
    document.getElementById('workout-timer').scrollIntoView({ behavior: 'smooth' });
    
    showNotification('Таймер запущен! Приготовьтесь к тренировке 💪');
}

// Скрыть таймер
function hideTimer() {
    document.getElementById('workout-timer').style.display = 'none';
    stopTimer();
    currentWorkoutData = null;
    showNotification('Таймер остановлен');
}

// Начать таймер упражнения
function startExerciseTimer() {
    if (!currentWorkoutData) return;
    
    isRestTime = false;
    restSeconds = 0;
    
    const exercises = currentWorkoutData.exercises;
    if (currentExerciseIndex >= exercises.length) {
        // Все упражнения выполнены
        completeWorkout();
        return;
    }
    
    const exercise = exercises[currentExerciseIndex];
    document.getElementById('timer-label').textContent = `Упражнение: ${exercise}`;
    document.getElementById('timer-label').style.color = '#007AFF';
    
    // Сбросить таймер
    stopTimer();
    timerSeconds = 0;
    updateTimerDisplay();
    
    // Сбросить прогресс-бар
    document.getElementById('timer-progress').style.width = '0%';
    
    // Запустить таймер
    timerInterval = setInterval(() => {
        timerSeconds++;
        updateTimerDisplay();
    }, 1000);
}

// Начать таймер отдыха
function startRestTimer() {
    if (!currentWorkoutData) return;
    
    isRestTime = true;
    restSeconds = 0;
    
    document.getElementById('timer-label').textContent = 'Отдых';
    document.getElementById('timer-label').style.color = '#4CD964';
    
    // Сбросить таймер
    stopTimer();
    timerSeconds = 0;
    updateTimerDisplay();
    
    // Сбросить прогресс-бар
    document.getElementById('timer-progress').style.width = '0%';
    
    // Запустить таймер отдыха
    timerInterval = setInterval(() => {
        timerSeconds++;
        restSeconds++;
        updateTimerDisplay();
        
        // Обновить прогресс-бар
        const progress = (restSeconds / totalRestSeconds) * 100;
        document.getElementById('timer-progress').style.width = `${progress}%`;
        
        // Звуковое уведомление за 5 секунд до конца
        if (restSeconds === totalRestSeconds - 5) {
            playSound('beep');
            showNotification('Осталось 5 секунд отдыха!');
        }
        
        if (restSeconds >= totalRestSeconds) {
            // Отдых завершен
            clearInterval(timerInterval);
            currentExerciseIndex++;
            setTimeout(() => {
                startExerciseTimer();
            }, 1000);
        }
    }, 1000);
}

// Обновить отображение таймера
function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('timer-display').textContent = display;
    
    // Изменение цвета при низком времени отдыха
    if (isRestTime && restSeconds >= totalRestSeconds - 10) {
        document.getElementById('timer-display').style.color = '#FF3B30';
        document.getElementById('timer-display').classList.add('pulse');
    } else if (isRestTime) {
        document.getElementById('timer-display').style.color = '#4CD964';
        document.getElementById('timer-display').classList.remove('pulse');
    } else {
        document.getElementById('timer-display').style.color = '#007AFF';
        document.getElementById('timer-display').classList.remove('pulse');
    }
}

// Воспроизвести звук
function playSound(type) {
    const settings = JSON.parse(localStorage.getItem('fitnesspro_settings') || '{}');
    if (!settings.sound && settings.sound !== undefined) return;
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        if (type === 'beep') {
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } else if (type === 'end') {
            oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        }
    } catch (e) {
        console.log('Аудио не доступно:', e);
    }
}

// Остановить таймер
function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Пауза/продолжить таймер
function pauseTimer() {
    const pauseBtn = document.getElementById('pause-btn');
    const icon = pauseBtn.querySelector('i');
    
    if (timerInterval) {
        // Пауза
        stopTimer();
        icon.className = 'fas fa-play';
        pauseBtn.innerHTML = '<i class="fas fa-play"></i> Продолжить';
        document.getElementById('timer-label').textContent += ' (Пауза)';
        showNotification('Таймер на паузе');
    } else {
        // Продолжить
        if (isRestTime) {
            startRestTimer();
        } else {
            startExerciseTimer();
        }
        icon.className = 'fas fa-pause';
        pauseBtn.innerHTML = '<i class="fas fa-pause"></i> Пауза';
        document.getElementById('timer-label').textContent = isRestTime ? 'Отдых' : `Упражнение: ${currentWorkoutData?.exercises[currentExerciseIndex] || ''}`;
        showNotification('Таймер возобновлен');
    }
}

// Пропустить отдых
function skipRest() {
    if (isRestTime) {
        stopTimer();
        playSound('beep');
        currentExerciseIndex++;
        startExerciseTimer();
        showNotification('Отдых пропущен');
    }
}

// Завершить тренировку
function stopWorkout() {
    if (confirm('Завершить тренировку досрочно?')) {
        hideTimer();
        showNotification('Тренировка завершена досрочно');
    }
}

// Завершить упражнение и начать отдых
function finishExercise() {
    if (!isRestTime && currentWorkoutData) {
        stopTimer();
        startRestTimer();
        showNotification('Упражнение завершено. Время отдыхать!');
    }
}

// Завершить тренировку полностью
function completeWorkout() {
    if (!currentWorkoutData) return;
    
    // Записываем тренировку в историю
    const workoutRecord = {
        id: Date.now(),
        workoutId: currentWorkoutData.id,
        name: currentWorkoutData.name,
        duration: Math.round(timerSeconds / 60),
        calories: currentWorkoutData.calories,
        date: new Date().toISOString(),
        type: currentWorkoutData.type,
        withTimer: true
    };
    
    const workoutHistory = JSON.parse(localStorage.getItem('fitnesspro_workouts') || '[]');
    workoutHistory.push(workoutRecord);
    localStorage.setItem('fitnesspro_workouts', JSON.stringify(workoutHistory));
    
    // Также добавляем в дневник
    const diaryEntries = JSON.parse(localStorage.getItem('fitnesspro_diary') || '[]');
    diaryEntries.push({
        id: Date.now(),
        workoutId: currentWorkoutData.id,
        workoutName: currentWorkoutData.name,
        duration: Math.round(timerSeconds / 60),
        calories: currentWorkoutData.calories,
        type: currentWorkoutData.type,
        exercises: currentWorkoutData.exercises.join('\n'),
        notes: 'Тренировка с таймером',
        date: new Date().toISOString()
    });
    localStorage.setItem('fitnesspro_diary', JSON.stringify(diaryEntries));
    
    hideTimer();
    playSound('end');
    
    // Показать результат
    showNotification(`🎉 Тренировка "${currentWorkoutData.name}" завершена!\nВремя: ${Math.round(timerSeconds/60)} мин\nСожжено: ${currentWorkoutData.calories} ккал`);
    
    // Обновляем главный экран
    if (window.updateHomeScreen) {
        window.updateHomeScreen();
    }
    if (window.updateProgressScreen) {
        window.updateProgressScreen();
    }
}

// Начать тренировку с таймером
function startWorkoutWithTimer(workoutId) {
    const allWorkouts = [
        ...(window.homeWorkouts || []),
        ...(window.gymWorkouts || []),
        ...(window.cardioWorkouts || [])
    ];
    
    const workout = allWorkouts.find(w => w.id === workoutId);
    
    if (!workout) {
        showNotification('Тренировка не найдена');
        return;
    }
    
    // Загружаем настройки времени отдыха
    const settings = JSON.parse(localStorage.getItem('fitnesspro_settings') || '{}');
    totalRestSeconds = settings.restTime || 60;
    
    // Показываем инструкцию
    const confirmStart = confirm(`Начать тренировку "${workout.name}" с таймером?\n\nДлительность: ${workout.duration} мин\nКалории: ${workout.calories} ккал\n\nМежду подходами будет ${totalRestSeconds} секунд отдыха.\n\nПосле каждого упражнения нажмите "Завершить упражнение", чтобы начать отдых.`);
    
    if (confirmStart) {
        showTimer(workout);
    }
}

// Добавить кнопку завершения упражнения
function addFinishExerciseButton() {
    const timerControls = document.querySelector('.timer-controls');
    if (timerControls && !document.getElementById('finish-exercise-btn')) {
        const finishBtn = document.createElement('button');
        finishBtn.className = 'timer-btn';
        finishBtn.id = 'finish-exercise-btn';
        finishBtn.innerHTML = '<i class="fas fa-check"></i> Завершить упражнение';
        finishBtn.onclick = finishExercise;
        finishBtn.style.display = 'none';
        
        timerControls.insertBefore(finishBtn, timerControls.children[2]);
        
        // Показывать кнопку только во время упражнения
        const observer = setInterval(() => {
            if (currentWorkoutData && !isRestTime) {
                finishBtn.style.display = 'block';
            } else {
                finishBtn.style.display = 'none';
            }
        }, 1000);
    }
}

// Инициализация таймера
function initTimer() {
    // Загружаем настройки таймера
    const savedRestTime = localStorage.getItem('fitnesspro_settings');
    if (savedRestTime) {
        const settings = JSON.parse(savedRestTime);
        totalRestSeconds = settings.restTime || 60;
    }
    
    // Добавляем обработчики событий
    document.addEventListener('DOMContentLoaded', () => {
        // Добавить кнопку завершения упражнения
        addFinishExerciseButton();
        
        // Переопределяем функцию startWorkout для использования таймера
        const originalStartWorkout = window.startWorkout;
        if (originalStartWorkout) {
            window.startWorkout = function(workoutId) {
                const useTimer = confirm('Начать тренировку с таймером отдыха? (Да - с таймером, Нет - без таймера)');
                
                if (useTimer) {
                    startWorkoutWithTimer(workoutId);
                } else {
                    originalStartWorkout.call(this, workoutId);
                }
            };
        }
        
        // Добавляем звуковые уведомления (если поддерживается)
        if (window.Notification && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    });
    
    // Функция для отправки уведомлений
    function sendNotification(title, body) {
        if (window.Notification && Notification.permission === 'granted') {
            new Notification(title, { 
                body, 
                icon: 'https://img.icons8.com/color/96/000000/weightlift.png',
                requireInteraction: true
            });
        }
    }
    
    // Проверяем окончание отдыха
    setInterval(() => {
        if (isRestTime && restSeconds === totalRestSeconds - 5) {
            // За 5 секунд до конца отдыха
            sendNotification('FitnessPro+', 'Осталось 5 секунд отдыха!');
        }
        if (isRestTime && restSeconds === totalRestSeconds) {
            sendNotification('FitnessPro+', 'Отдых завершен! Начинайте следующее упражнение.');
        }
    }, 1000);
}

// Экспортируем функции для использования в других файлах
window.showTimer = showTimer;
window.hideTimer = hideTimer;
window.pauseTimer = pauseTimer;
window.skipRest = skipRest;
window.stopWorkout = stopWorkout;
window.finishExercise = finishExercise;
window.startWorkoutWithTimer = startWorkoutWithTimer;
window.completeWorkout = completeWorkout;

// Запускаем инициализацию таймера
initTimer();