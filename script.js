// Datos del proyecto con progreso
let projectData = [
    // Nivel 0 - Proyecto Principal
    { id: 0, name: "PROYECTO: Diseño Portafolio Productos Sostenibles", start: "2025-09-15", end: "2026-04-14", level: 0, resource: "Gerente Proyecto", progress: 0 },
    
    // Nivel 1 - Fases Principales
    { id: 1, name: "GESTIÓN INICIAL DEL PROYECTO", start: "2025-09-15", end: "2025-09-30", level: 1, resource: "Gerente Proyecto", progress: 0 },
    { id: 2, name: "INVESTIGACIÓN MATERIALES SOSTENIBLES", start: "2025-10-01", end: "2025-10-30", level: 1, resource: "Lizeth Rátiva", progress: 0 },
    { id: 3, name: "DISEÑO PORTAFOLIO PRODUCTOS", start: "2025-11-01", end: "2025-12-15", level: 1, resource: "Jessica López", progress: 0 },
    { id: 4, name: "CADENA DE SUMINISTRO SOSTENIBLE", start: "2025-12-21", end: "2026-01-24", level: 1, resource: "Lizeth Rátiva", progress: 0 },
    { id: 5, name: "PROTOCOLOS COMUNICACIÓN INTERNA", start: "2026-02-04", end: "2026-02-28", level: 1, resource: "Gustavo Giraldo", progress: 0 },
    { id: 6, name: "MÉTRICAS Y SISTEMA DE CONTROL", start: "2026-03-01", end: "2026-03-20", level: 1, resource: "Luis Alarcón", progress: 0 },
    { id: 7, name: "HOJA DE RUTA ESTRATÉGICA", start: "2026-03-21", end: "2026-04-04", level: 1, resource: "Gerente Proyecto", progress: 0 },
    { id: 8, name: "CIERRE DEL PROYECTO", start: "2026-04-05", end: "2026-04-14", level: 1, resource: "Gerente Proyecto", progress: 0 },
    
    // Nivel 2 - Tareas Específicas
    { id: 1.1, name: "Definición del Alcance", start: "2025-09-15", end: "2025-09-19", level: 2, resource: "Luis Alarcón", progress: 0 },
    { id: 1.2, name: "Identificación Partes Interesadas", start: "2025-09-20", end: "2025-09-23", level: 2, resource: "Jenny Duque", progress: 0 },
    { id: 1.3, name: "Plan de Comunicaciones", start: "2025-09-24", end: "2025-09-26", level: 2, resource: "Jessica López", progress: 0 },
    { id: 1.4, name: "Metodología de Trabajo", start: "2025-09-27", end: "2025-09-29", level: 2, resource: "Gustavo Giraldo", progress: 0 },
    
    { id: 2.1, name: "Estudio Mercado Materiales", start: "2025-10-01", end: "2025-10-10", level: 2, resource: "Equipo Completo", progress: 0 },
    { id: 2.2, name: "Evaluación Técnica Materiales", start: "2025-10-11", end: "2025-10-25", level: 2, resource: "Luis Alarcón", progress: 0 },
    { id: 2.3, name: "Análisis de Proveedores", start: "2025-10-15", end: "2025-10-26", level: 2, resource: "Jenny Duque", progress: 0 },
    { id: 2.4, name: "Evaluación Costos-Beneficios", start: "2025-10-23", end: "2025-10-30", level: 2, resource: "Gustavo Giraldo", progress: 0 },
    
    { id: 3.1, name: "Definición Líneas de Producto", start: "2025-11-01", end: "2025-11-10", level: 2, resource: "Equipo Completo", progress: 0 },
    { id: 3.2, name: "Diseño de Prototipos", start: "2025-11-11", end: "2025-11-30", level: 2, resource: "Luis Alarcón", progress: 0 },
    
    // Hitos importantes
    { id: 7.4, name: "ENTREGA FINAL HOJA DE RUTA", start: "2026-04-03", end: "2026-04-03", level: "milestone", resource: "Gerente Proyecto", progress: 0 },
    { id: 8.3, name: "PRESENTACIÓN RESULTADOS", start: "2026-04-11", end: "2026-04-11", level: "milestone", resource: "Gerente Proyecto", progress: 0 }
];

// Variables globales
let currentTask = null;
const startDate = new Date('2025-09-01');
const endDate = new Date('2026-05-01');
const dayWidth = 2;
const taskHeight = 50;

// Cargar progreso guardado
function loadProgress() {
    const savedProgress = localStorage.getItem('projectProgress');
    if (savedProgress) {
        const progressData = JSON.parse(savedProgress);
        projectData = projectData.map(task => {
            const savedTask = progressData.find(t => t.id === task.id);
            return savedTask ? { ...task, progress: savedTask.progress } : task;
        });
    }
    updateOverallProgress();
}

// Guardar progreso
function saveProgressToStorage() {
    localStorage.setItem('projectProgress', JSON.stringify(projectData));
}

// Inicializar diagrama
function initGantt() {
    loadProgress();
    createTimelineHeader();
    createTimelineGrid();
    createTasksPanel();
    createGanttBars();
    updateOverallProgress();
}

// Crear cabecera de timeline
function createTimelineHeader() {
    const header = document.getElementById('timelineHeader');
    header.innerHTML = '';
    
    let currentDate = new Date(startDate);
    while (currentDate <= endDate) {
        const monthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
        const daysInMonth = (monthEnd - currentDate) / (1000 * 60 * 60 * 24) + 1;
        const width = daysInMonth * dayWidth;
        
        const monthSection = document.createElement('div');
        monthSection.className = 'month-section';
        monthSection.style.width = width + 'px';
        monthSection.textContent = currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }).toUpperCase();
        
        header.appendChild(monthSection);
        
        currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
    }
}

// Crear grid de timeline
function createTimelineGrid() {
    const grid = document.getElementById('timelineGrid');
    grid.innerHTML = '';
    
    let currentDate = new Date(startDate);
    while (currentDate <= endDate) {
        const daysFromStart = Math.floor((currentDate - startDate) / (1000 * 60 * 60 * 24));
        const left = daysFromStart * dayWidth;
        
        const gridLine = document.createElement('div');
        gridLine.className = 'grid-line' + (currentDate.getDate() === 1 ? ' month' : '');
        gridLine.style.left = left + 'px';
        
        grid.appendChild(gridLine);
        
        currentDate.setDate(currentDate.getDate() + 1);
    }
}

// Crear panel de tareas con progreso
function createTasksPanel() {
    const panel = document.getElementById('tasksPanel');
    panel.innerHTML = '';
    
    projectData.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = `task-item level-${task.level} ${task.progress === 100 ? 'completed' : ''}`;
        
        taskItem.innerHTML = `
            <span>${task.name}</span>
            <div class="task-progress">
                <div class="task-progress-fill" style="width: ${task.progress}%"></div>
            </div>
        `;
        
        taskItem.setAttribute('data-task-id', task.id);
        
        taskItem.addEventListener('click', () => {
            showProgressModal(task);
        });
        
        panel.appendChild(taskItem);
    });
}

// Crear barras de Gantt con progreso
function createGanttBars() {
    const barsContainer = document.getElementById('ganttBars');
    barsContainer.innerHTML = '';
    
    projectData.forEach((task, index) => {
        const start = new Date(task.start);
        const end = new Date(task.end);
        
        const daysFromStart = Math.floor((start - startDate) / (1000 * 60 * 60 * 24));
        const duration = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
        
        const left = daysFromStart * dayWidth;
        const width = duration * dayWidth;
        const top = index * taskHeight;
        
        const ganttBar = document.createElement('div');
        ganttBar.className = `gantt-bar level-${task.level} ${task.progress === 100 ? 'completed' : ''}`;
        ganttBar.style.left = left + 'px';
        ganttBar.style.width = width + 'px';
        ganttBar.style.top = top + 'px';
        
        // Agregar barra de progreso interna
        if (task.progress > 0 && task.level !== 'milestone') {
            const progressBar = document.createElement('div');
            progressBar.className = 'bar-progress';
            progressBar.style.width = `${task.progress}%`;
            ganttBar.appendChild(progressBar);
        }
        
        ganttBar.textContent = task.level === 'milestone' ? '⭐' : task.name;
        
        ganttBar.addEventListener('mouseenter', (e) => showTooltip(e, task));
        ganttBar.addEventListener('mouseleave', hideTooltip);
        ganttBar.addEventListener('click', () => showProgressModal(task));
        
        barsContainer.appendChild(ganttBar);
    });
}

// Mostrar modal de progreso
function showProgressModal(task) {
    currentTask = task;
    const modal = document.getElementById('progressModal');
    const taskInfo = document.getElementById('modalTaskInfo');
    const slider = document.getElementById('progressSlider');
    
    taskInfo.innerHTML = `
        <p><strong>${task.name}</strong></p>
        <p><strong>Responsable:</strong> ${task.resource}</p>
        <p><strong>Duración:</strong> ${calculateDuration(task.start, task.end)} días</p>
        <p><strong>Progreso actual:</strong> ${task.progress}%</p>
    `;
    
    slider.value = task.progress;
    updateProgressValue(task.progress);
    
    modal.style.display = 'block';
}

function closeProgressModal() {
    document.getElementById('progressModal').style.display = 'none';
    currentTask = null;
}

function updateProgressValue(value) {
    document.getElementById('progressValue').textContent = `${value}%`;
}

// Guardar progreso
function saveProgress() {
    if (!currentTask) return;
    
    const newProgress = parseInt(document.getElementById('progressSlider').value);
    currentTask.progress = newProgress;
    
    // Actualizar visualización
    updateTaskDisplay(currentTask);
    updateOverallProgress();
    saveProgressToStorage();
    
    closeProgressModal();
}

// Marcar como completado
function markAsCompleted() {
    if (!currentTask) return;
    
    currentTask.progress = 100;
    document.getElementById('progressSlider').value = 100;
    updateProgressValue(100);
    
    updateTaskDisplay(currentTask);
    updateOverallProgress();
    saveProgressToStorage();
}

// Reiniciar progreso
function resetProgress() {
    if (confirm('¿Estás seguro de que quieres reiniciar todo el progreso?')) {
        projectData.forEach(task => {
            task.progress = 0;
        });
        localStorage.removeItem('projectProgress');
        createTasksPanel();
        createGanttBars();
        updateOverallProgress();
    }
}

// Exportar progreso
function exportProgress() {
    const progressData = {
        fechaExportacion: new Date().toISOString(),
        proyecto: "Diseño Portafolio Productos Sostenibles",
        datos: projectData
    };
    
    const dataStr = JSON.stringify(progressData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `progreso-proyecto-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
}

// Actualizar visualización de tarea
function updateTaskDisplay(task) {
    // Actualizar panel de tareas
    const taskElement = document.querySelector(`[data-task-id="${task.id}"]`);
    if (taskElement) {
        const progressFill = taskElement.querySelector('.task-progress-fill');
        progressFill.style.width = `${task.progress}%`;
        
        if (task.progress === 100) {
            taskElement.classList.add('completed');
        } else {
            taskElement.classList.remove('completed');
        }
    }
    
    // Actualizar barras de Gantt
    createGanttBars();
}

// Calcular progreso general
function updateOverallProgress() {
    const totalTasks = projectData.filter(task => task.level !== 0).length;
    const completedTasks = projectData.filter(task => task.level !== 0 && task.progress === 100).length;
    const overallProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    document.getElementById('overallProgressFill').style.width = `${overallProgress}%`;
    document.getElementById('overallProgressText').textContent = `${overallProgress}%`;
}

// Calcular duración en días
function calculateDuration(start, end) {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
}

// Tooltip functions
function showTooltip(event, task) {
    const tooltip = document.getElementById('tooltip');
    const duration = calculateDuration(task.start, task.end);
    
    tooltip.innerHTML = `
        <strong>${task.name}</strong><br>
        <strong>Duración:</strong> ${duration} días<br>
        <strong>Inicio:</strong> ${task.start}<br>
        <strong>Fin:</strong> ${task.end}<br>
        <strong>Responsable:</strong> ${task.resource}<br>
        <strong>Progreso:</strong> ${task.progress}%
    `;
    
    tooltip.style.display = 'block';
    tooltip.style.left = (event.pageX + 10) + 'px';
    tooltip.style.top = (event.pageY + 10) + 'px';
}

function hideTooltip() {
    document.getElementById('tooltip').style.display = 'none';
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('progressModal');
    if (event.target === modal) {
        closeProgressModal();
    }
}

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', initGantt);