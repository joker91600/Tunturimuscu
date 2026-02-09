// Database of exercises for Tunturi WT80
const exercisesDatabase = [
    {
        id: 'bicep-curl',
        name: 'Bicep Curl',
        muscles: ['BRAS'],
        muscleLabel: 'Bras',
        gif: 'assets/bicep_curl.gif',
        muscleImg: 'assets/bicep_curl.png'
    },
    {
        id: 'chest-press',
        name: 'Chest Press',
        muscles: ['PECTORAUX'],
        muscleLabel: 'Pectoraux',
        gif: 'assets/Chest_Press.gif',
        muscleImg: 'assets/Chest_Press.png'
    },
    {
        id: 'chest-pull',
        name: 'Chest Pull',
        muscles: ['BRAS'],
        muscleLabel: 'Bras',
        gif: 'assets/Chest_Pull.gif',
        muscleImg: 'assets/Chest_Pull.png'
    },
    {
        id: 'good-morning',
        name: 'Good Morning',
        muscles: ['BAS DU CORPS'],
        muscleLabel: 'Bas du corps',
        gif: 'assets/Good_Morning.gif',
        muscleImg: 'assets/Good_Morning.png'
    },
    {
        id: 'incline-chest',
        name: 'Incline Chest Press',
        muscles: ['PECTORAUX'],
        muscleLabel: 'Pectoraux',
        gif: 'assets/Incline_Chest_Press.gif',
        muscleImg: 'assets/Incline_Chest_Press.png'
    },
    {
        id: 'lat-pull-down',
        name: 'Lat Pull Down',
        muscles: ['EPAULE', 'DOS'],
        muscleLabel: 'Épaules & Dos',
        gif: 'assets/Lat_Pull_Down.gif',
        muscleImg: 'assets/Lat_Pull_Down.png'
    },
    {
        id: 'low-row',
        name: 'Low Row',
        muscles: ['DOS'],
        muscleLabel: 'Dos',
        gif: 'assets/Low_Row.gif',
        muscleImg: 'assets/Low_Row.png'
    },
    {
        id: 'one-hand-pull',
        name: 'One Hand Pull',
        muscles: ['EPAULE', 'DOS'],
        muscleLabel: 'Épaules & Dos',
        gif: 'assets/One_Hand_Pull.gif',
        muscleImg: 'assets/One_Hand_Pull.png'
    },
    {
        id: 'rowing',
        name: 'Rowing',
        muscles: ['EPAULE', 'DOS'],
        muscleLabel: 'Épaules & Dos',
        gif: 'assets/Rowing.gif',
        muscleImg: 'assets/Rowing.png'
    },
    {
        id: 'shoulder-shrugs',
        name: 'Shoulder Shrugs',
        muscles: ['EPAULE'],
        muscleLabel: 'Épaules',
        gif: 'assets/Shoulder_Shrugs.gif',
        muscleImg: 'assets/Shoulder_Shrugs.png'
    },
    {
        id: 'single-arm-row',
        name: 'Single Arm Row',
        muscles: ['BRAS', 'EPAULE'],
        muscleLabel: 'Bras & Épaules',
        gif: 'assets/Single_Arm_Row.gif',
        muscleImg: 'assets/Single_Arm_Row.png'
    },
    {
        id: 'squats',
        name: 'Squats',
        muscles: ['BAS DU CORPS'],
        muscleLabel: 'Bas du corps',
        gif: 'assets/Squats.gif',
        muscleImg: 'assets/Squats.png'
    },
    {
        id: 'static-lunge',
        name: 'Static Lunge',
        muscles: ['BAS DU CORPS'],
        muscleLabel: 'Bas du corps',
        gif: 'assets/Static_Lunge.gif',
        muscleImg: 'assets/Static_Lunge.png'
    },
    {
        id: 'triceps-behind-neck',
        name: 'Triceps Behind Nape of Neck',
        muscles: ['BRAS'],
        muscleLabel: 'Bras',
        gif: 'assets/Triceps_Behind_Nape_Of_Neck.gif',
        muscleImg: 'assets/Triceps_Behind_Nape_Of_Neck.png'
    },
    {
        id: 'triceps-extension',
        name: 'Triceps Extension',
        muscles: ['BRAS'],
        muscleLabel: 'Bras',
        gif: 'assets/Triceps_Extension.gif',
        muscleImg: 'assets/Triceps_Extension.png'
    }
];

// App State
const appState = {
    currentPage: 'stats',
    programs: [],
    currentProgram: null,
    editingIndex: null,
    muscleFilter: 'all',
    activeWorkout: null,
    currentExerciseIndex: 0,
    currentSet: 1,
    timerInterval: null,
    timerSeconds: 0,
    timerRunning: false,
    totalWorkouts: 0
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadPrograms();
    loadStats();
    initializeNavigation();
    initializeExercises();
    initializeFilters();
    updateDashboard();
});

// Navigation
function initializeNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            switchPage(page);
        });
    });
}

function switchPage(pageName) {
    // Update nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === pageName);
    });
    
    // Update pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`${pageName}-page`).classList.add('active');
    
    appState.currentPage = pageName;
    
    // Load content
    if (pageName === 'workout') {
        renderWorkoutSelection();
    } else if (pageName === 'programs') {
        renderPrograms();
    } else if (pageName === 'stats') {
        updateDashboard();
    }
}

// Exercises
function initializeExercises() {
    renderExercises();
    
    const searchInput = document.getElementById('exerciseSearch');
    searchInput.addEventListener('input', () => {
        renderExercises();
    });
}

function initializeFilters() {
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            appState.muscleFilter = chip.dataset.filter;
            renderExercises();
        });
    });
}

function renderExercises() {
    const container = document.getElementById('exercisesList');
    const searchTerm = document.getElementById('exerciseSearch').value.toLowerCase();
    const filter = appState.muscleFilter;
    
    const filtered = exercisesDatabase.filter(ex => {
        const matchesSearch = ex.name.toLowerCase().includes(searchTerm);
        const matchesMuscle = filter === 'all' || ex.muscles.includes(filter);
        return matchesSearch && matchesMuscle;
    });
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔍</div>
                <div class="empty-text">Aucun exercice trouvé</div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filtered.map(ex => `
        <div class="exercise-card" onclick="showExerciseDetail('${ex.id}')">
            <img src="${ex.gif}" alt="${ex.name}" class="exercise-gif">
            <div class="exercise-info">
                <div class="exercise-muscles">${ex.muscleLabel}</div>
                <div class="exercise-name">${ex.name}</div>
            </div>
        </div>
    `).join('');
}

function showExerciseDetail(exerciseId) {
    const exercise = exercisesDatabase.find(ex => ex.id === exerciseId);
    if (!exercise) return;
    
    const modal = document.getElementById('exerciseModal');
    const detail = document.getElementById('exerciseDetail');
    
    detail.innerHTML = `
        <img src="${exercise.gif}" alt="${exercise.name}" class="exercise-detail-gif">
        <div class="exercise-muscles" style="margin-bottom: 12px;">${exercise.muscleLabel}</div>
        <h3 style="font-size: 24px; font-weight: 700; margin-bottom: 20px;">${exercise.name}</h3>
        <h4 style="font-size: 17px; font-weight: 600; margin-bottom: 12px;">Muscles travaillés</h4>
        <img src="${exercise.muscleImg}" alt="Muscles" class="muscle-diagram">
    `;
    
    modal.classList.add('active');
}

// Programs
function renderPrograms() {
    const container = document.getElementById('programsList');
    
    if (appState.programs.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📋</div>
                <div class="empty-text">Aucun programme créé</div>
                <button class="btn btn-primary" onclick="openProgramModal()">
                    <span>➕</span> Créer ton premier programme
                </button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appState.programs.map((program, index) => `
        <div class="program-card" onclick="startWorkout(${index})">
            <div class="program-header">
                <div class="program-name">${program.name}</div>
                <div class="program-actions">
                    <button class="icon-btn" onclick="event.stopPropagation(); editProgram(${index})">✏️</button>
                    <button class="icon-btn" onclick="event.stopPropagation(); deleteProgram(${index})">🗑️</button>
                </div>
            </div>
            <div class="program-meta">${program.exercises.length} exercice${program.exercises.length > 1 ? 's' : ''}</div>
        </div>
    `).join('');
}

function openProgramModal() {
    appState.editingIndex = null;
    appState.currentProgram = { name: '', exercises: [] };
    document.getElementById('programName').value = '';
    renderProgramExercises();
    document.getElementById('programModal').classList.add('active');
}

function editProgram(index) {
    appState.editingIndex = index;
    appState.currentProgram = JSON.parse(JSON.stringify(appState.programs[index]));
    document.getElementById('programName').value = appState.currentProgram.name;
    renderProgramExercises();
    document.getElementById('programModal').classList.add('active');
}

function deleteProgram(index) {
    if (confirm('Supprimer ce programme ?')) {
        appState.programs.splice(index, 1);
        savePrograms();
        renderPrograms();
        updateDashboard();
    }
}

function renderProgramExercises() {
    const container = document.getElementById('programExercises');
    
    if (!appState.currentProgram.exercises.length) {
        container.innerHTML = `
            <div class="empty-state" style="padding: 40px 20px;">
                <div class="empty-icon" style="font-size: 48px;">💪</div>
                <div class="empty-text">Aucun exercice ajouté</div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appState.currentProgram.exercises.map((ex, index) => `
        <div class="program-exercise">
            <div class="program-exercise-header">
                <div class="program-exercise-name">${ex.name}</div>
                <button class="delete-btn" onclick="removeExercise(${index})">✕</button>
            </div>
            <div class="params-grid">
                <input type="number" class="param-input" placeholder="Séries" value="${ex.sets || ''}" 
                    onchange="updateExerciseParam(${index}, 'sets', this.value)">
                <input type="number" class="param-input" placeholder="Reps" value="${ex.reps || ''}"
                    onchange="updateExerciseParam(${index}, 'reps', this.value)">
                <input type="number" class="param-input" placeholder="Charge (kg)" value="${ex.weight || ''}"
                    onchange="updateExerciseParam(${index}, 'weight', this.value)">
                <input type="number" class="param-input" placeholder="Repos (s)" value="${ex.rest || ''}"
                    onchange="updateExerciseParam(${index}, 'rest', this.value)">
            </div>
        </div>
    `).join('');
}

function removeExercise(index) {
    appState.currentProgram.exercises.splice(index, 1);
    renderProgramExercises();
}

function updateExerciseParam(index, param, value) {
    appState.currentProgram.exercises[index][param] = value;
}

function openExerciseSelector() {
    const container = document.getElementById('selectorList');
    container.innerHTML = exercisesDatabase.map(ex => `
        <div class="program-card" onclick="addExerciseToProgram('${ex.id}')">
            <div class="program-header">
                <div class="program-name" style="font-size: 17px;">${ex.name}</div>
            </div>
            <div class="program-meta">${ex.muscleLabel}</div>
        </div>
    `).join('');
    document.getElementById('selectorModal').classList.add('active');
}

function addExerciseToProgram(exerciseId) {
    const exercise = exercisesDatabase.find(ex => ex.id === exerciseId);
    if (!exercise) return;
    
    appState.currentProgram.exercises.push({
        id: exercise.id,
        name: exercise.name,
        sets: '',
        reps: '',
        weight: '',
        rest: ''
    });
    
    renderProgramExercises();
    closeModal('selectorModal');
}

function saveProgram() {
    const name = document.getElementById('programName').value.trim();
    
    if (!name) {
        alert('Veuillez entrer un nom pour le programme');
        return;
    }
    
    if (!appState.currentProgram.exercises.length) {
        alert('Veuillez ajouter au moins un exercice');
        return;
    }
    
    appState.currentProgram.name = name;
    
    if (appState.editingIndex !== null) {
        appState.programs[appState.editingIndex] = appState.currentProgram;
    } else {
        appState.programs.push(appState.currentProgram);
    }
    
    savePrograms();
    renderPrograms();
    updateDashboard();
    closeModal('programModal');
}

// Workout Session
function renderWorkoutSelection() {
    const container = document.getElementById('workoutContent');
    
    if (appState.programs.length === 0) {
        container.innerHTML = `
            <h1 class="page-title">Séance</h1>
            <p class="page-subtitle">Commence un entraînement</p>
            <div class="empty-state">
                <div class="empty-icon">🏋️</div>
                <div class="empty-text">Aucun programme disponible</div>
                <button class="btn btn-primary" onclick="switchPage('programs')">
                    Créer un programme
                </button>
            </div>
        `;
        return;
    }
    
    if (!appState.activeWorkout) {
        container.innerHTML = `
            <h1 class="page-title">Séance</h1>
            <p class="page-subtitle">Choisis ton programme</p>
            ${appState.programs.map((program, index) => `
                <div class="program-card" onclick="startWorkout(${index})">
                    <div class="program-header">
                        <div class="program-name">${program.name}</div>
                    </div>
                    <div class="program-meta">${program.exercises.length} exercice${program.exercises.length > 1 ? 's' : ''}</div>
                </div>
            `).join('')}
        `;
    } else {
        renderActiveWorkout();
    }
}

function startWorkout(programIndex) {
    const program = appState.programs[programIndex];
    appState.activeWorkout = {
        programName: program.name,
        exercises: JSON.parse(JSON.stringify(program.exercises)),
        startTime: Date.now()
    };
    appState.currentExerciseIndex = 0;
    appState.currentSet = 1;
    renderActiveWorkout();
}

function renderActiveWorkout() {
    const container = document.getElementById('workoutContent');
    const exercise = appState.activeWorkout.exercises[appState.currentExerciseIndex];
    const exerciseData = exercisesDatabase.find(ex => ex.id === exercise.id);
    const progress = ((appState.currentExerciseIndex) / appState.activeWorkout.exercises.length) * 100;
    const totalSets = parseInt(exercise.sets) || 1;
    
    container.innerHTML = `
        <h1 class="page-title">${appState.activeWorkout.programName}</h1>
        <div class="progress-bar">
            <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
        
        <div class="current-exercise">
            <div class="exercise-number">Exercice ${appState.currentExerciseIndex + 1}/${appState.activeWorkout.exercises.length}</div>
            <div class="current-exercise-name">${exercise.name}</div>
            
            <img src="${exerciseData.gif}" alt="${exercise.name}" style="width: 100%; max-width: 400px; border-radius: 14px; margin: 16px 0;">
            
            <div class="set-tracker">
                ${Array.from({length: totalSets}, (_, i) => `
                    <div class="set-dot ${i < appState.currentSet - 1 ? 'completed' : ''} ${i === appState.currentSet - 1 ? 'current' : ''}"></div>
                `).join('')}
            </div>
            
            <div style="font-size: 17px; color: var(--text-secondary); margin: 12px 0;">
                Série ${appState.currentSet}/${totalSets}
            </div>
            
            <div class="exercise-params">
                ${exercise.reps ? `
                    <div class="param-card">
                        <div class="param-label">Répétitions</div>
                        <div class="param-value">${exercise.reps}</div>
                    </div>
                ` : ''}
                ${exercise.weight ? `
                    <div class="param-card">
                        <div class="param-label">Charge</div>
                        <div class="param-value">${exercise.weight} kg</div>
                    </div>
                ` : ''}
            </div>
        </div>
        
        ${exercise.rest ? `
            <div class="timer-container">
                <div class="timer-label">Temps de repos</div>
                <div class="timer-display">${formatTime(appState.timerSeconds || parseInt(exercise.rest))}</div>
                <div class="timer-controls">
                    ${!appState.timerRunning ? `
                        <button class="timer-btn start" onclick="startTimer(${exercise.rest})">Démarrer</button>
                    ` : `
                        <button class="timer-btn pause" onclick="pauseTimer()">Pause</button>
                    `}
                    <button class="timer-btn reset" onclick="resetTimer(${exercise.rest})">Reset</button>
                </div>
            </div>
        ` : ''}
        
        <div style="display: flex; gap: 12px; margin-top: 24px;">
            <button class="btn btn-secondary" onclick="completeSet()">
                Série terminée
            </button>
        </div>
        
        <button class="btn btn-danger" onclick="endWorkout()" style="margin-top: 12px;">
            Terminer la séance
        </button>
    `;
}

function completeSet() {
    const exercise = appState.activeWorkout.exercises[appState.currentExerciseIndex];
    const totalSets = parseInt(exercise.sets) || 1;
    
    if (appState.currentSet < totalSets) {
        appState.currentSet++;
        resetTimer(parseInt(exercise.rest));
        renderActiveWorkout();
    } else {
        nextExercise();
    }
}

function nextExercise() {
    stopTimer();
    
    if (appState.currentExerciseIndex < appState.activeWorkout.exercises.length - 1) {
        appState.currentExerciseIndex++;
        appState.currentSet = 1;
        renderActiveWorkout();
    } else {
        completeWorkout();
    }
}

function completeWorkout() {
    appState.totalWorkouts++;
    saveStats();
    
    const container = document.getElementById('workoutContent');
    container.innerHTML = `
        <div class="completion-card">
            <div class="completion-icon">🎉</div>
            <div class="completion-title">Séance terminée !</div>
            <div class="completion-message">Excellent travail !</div>
        </div>
        <button class="btn btn-primary" onclick="endWorkout()">
            Retour à l'accueil
        </button>
    `;
    
    appState.activeWorkout = null;
}

function endWorkout() {
    if (appState.activeWorkout && !confirm('Êtes-vous sûr de vouloir terminer la séance ?')) {
        return;
    }
    
    stopTimer();
    appState.activeWorkout = null;
    appState.currentExerciseIndex = 0;
    appState.currentSet = 1;
    switchPage('stats');
}

// Timer
function startTimer(seconds) {
    if (!appState.timerSeconds) {
        appState.timerSeconds = parseInt(seconds);
    }
    
    appState.timerRunning = true;
    
    appState.timerInterval = setInterval(() => {
        appState.timerSeconds--;
        
        const display = document.querySelector('.timer-display');
        if (display) {
            display.textContent = formatTime(appState.timerSeconds);
        }
        
        if (appState.timerSeconds <= 0) {
            stopTimer();
            // Vibration and sound could be added here
            alert('Temps de repos terminé !');
        }
    }, 1000);
    
    renderActiveWorkout();
}

function pauseTimer() {
    clearInterval(appState.timerInterval);
    appState.timerRunning = false;
    renderActiveWorkout();
}

function stopTimer() {
    clearInterval(appState.timerInterval);
    appState.timerRunning = false;
    appState.timerSeconds = 0;
}

function resetTimer(seconds) {
    stopTimer();
    appState.timerSeconds = parseInt(seconds);
    const display = document.querySelector('.timer-display');
    if (display) {
        display.textContent = formatTime(appState.timerSeconds);
    }
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Dashboard
function updateDashboard() {
    document.getElementById('totalExercises').textContent = exercisesDatabase.length;
    document.getElementById('totalPrograms').textContent = appState.programs.length;
    document.getElementById('totalWorkouts').textContent = appState.totalWorkouts;
    
    const container = document.getElementById('recentPrograms');
    const recent = appState.programs.slice(-3).reverse();
    
    if (recent.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📋</div>
                <div class="empty-text">Aucun programme créé</div>
            </div>
        `;
    } else {
        container.innerHTML = recent.map((program, index) => {
            const actualIndex = appState.programs.length - 1 - index;
            return `
                <div class="program-card" onclick="startWorkout(${actualIndex})">
                    <div class="program-header">
                        <div class="program-name">${program.name}</div>
                    </div>
                    <div class="program-meta">${program.exercises.length} exercice${program.exercises.length > 1 ? 's' : ''}</div>
                </div>
            `;
        }).join('');
    }
}

// Storage
function savePrograms() {
    localStorage.setItem('tunturi-programs', JSON.stringify(appState.programs));
}

function loadPrograms() {
    const saved = localStorage.getItem('tunturi-programs');
    if (saved) {
        try {
            appState.programs = JSON.parse(saved);
        } catch (e) {
            appState.programs = [];
        }
    }
}

function saveStats() {
    localStorage.setItem('tunturi-workouts', appState.totalWorkouts.toString());
}

function loadStats() {
    const saved = localStorage.getItem('tunturi-workouts');
    if (saved) {
        appState.totalWorkouts = parseInt(saved) || 0;
    }
}

// Modal
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}
