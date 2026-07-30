// ==========================================
// App State
// ==========================================
let state = {
    theme: 'dark',
    subjects: [],
    tasks: [],
    ddays: [],
    timetable: {},
    calendarEvents: [],
    recentSearches: [],
    totalFocusMinutes: 0,
    timerMinutes: 25,
    currentView: 'dashboard',
    geminiApiKey: '',
    chatHistory: []
};

// ==========================================
// DOM Elements
// ==========================================
const bodyEl = document.body;
const dateElement = document.getElementById('current-date');
const pageTitleEl = document.getElementById('page-title');

const navDashboard = document.getElementById('nav-dashboard');
const navTimetable = document.getElementById('nav-timetable');
const navCalendar = document.getElementById('nav-calendar');
const navDictionary = document.getElementById('nav-dictionary');
const navGemini = document.getElementById('nav-gemini');
const subjectListEl = document.getElementById('subject-list');
const themeToggleBtn = document.getElementById('theme-toggle');

const dashboardView = document.getElementById('dashboard-view');
const timetableView = document.getElementById('timetable-view');
const calendarView = document.getElementById('calendar-view');
const dictionaryView = document.getElementById('dictionary-view');
const geminiView = document.getElementById('gemini-view');
const subjectView = document.getElementById('subject-view');

const totalTasksEl = document.getElementById('total-tasks');
const completedTasksEl = document.getElementById('completed-tasks');
const focusTimeEl = document.getElementById('focus-time');
const progressPercentEl = document.getElementById('progress-percent');
const dashboardTaskList = document.getElementById('dashboard-task-list');
const taskFilterSubject = document.getElementById('task-filter-subject');

const timeDisplay = document.getElementById('time-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const timerSection = document.querySelector('.timer-section');
const timerSettingsBtn = document.getElementById('timer-settings-btn');
const timerSettingsPanel = document.getElementById('timer-settings');
const customTimeInput = document.getElementById('custom-time-input');
const applyTimeBtn = document.getElementById('apply-time-btn');

const ddayListEl = document.getElementById('dday-list');
const addDdayBtn = document.getElementById('add-dday-btn');
const ddayModal = document.getElementById('dday-modal');
const newDdayTitle = document.getElementById('new-dday-title');
const newDdayDate = document.getElementById('new-dday-date');
const cancelDdayBtn = document.getElementById('cancel-dday-btn');
const saveDdayBtn = document.getElementById('save-dday-btn');

const timetableBody = document.getElementById('timetable-body');
const timetableModal = document.getElementById('timetable-modal');
const timetableSlotInfo = document.getElementById('timetable-slot-info');
const timetableSubjectSelect = document.getElementById('timetable-subject-select');
const clearSlotBtn = document.getElementById('clear-slot-btn');
const cancelTimetableBtn = document.getElementById('cancel-timetable-btn');
const saveTimetableBtn = document.getElementById('save-timetable-btn');

const prevMonthBtn = document.getElementById('prev-month-btn');
const nextMonthBtn = document.getElementById('next-month-btn');
const calendarMonthYear = document.getElementById('calendar-month-year');
const calendarDaysContainer = document.getElementById('calendar-days-container');
const calendarModal = document.getElementById('calendar-modal');
const calendarModalTitle = document.getElementById('calendar-modal-title');
const calendarEventTitle = document.getElementById('calendar-event-title');
const calendarEventSubject = document.getElementById('calendar-event-subject');
const cancelCalendarBtn = document.getElementById('cancel-calendar-btn');
const saveCalendarBtn = document.getElementById('save-calendar-btn');

const eventDetailModal = document.getElementById('event-detail-modal');
const detailModalTitle = document.getElementById('detail-modal-title');
const detailEventDate = document.getElementById('detail-event-date');
const detailEventSubject = document.getElementById('detail-event-subject');
const deleteEventBtn = document.getElementById('delete-event-btn');
const closeDetailBtn = document.getElementById('close-detail-btn');

const dictionarySearchForm = document.getElementById('dictionary-search-form');
const dictionarySearchInput = document.getElementById('dictionary-search-input');
const recentSearchTags = document.getElementById('recent-search-tags');
const dictionaryPlaceholder = document.getElementById('dictionary-placeholder');
const dictionaryLoader = document.getElementById('dictionary-loader');
const dictionaryResultBody = document.getElementById('dictionary-result-body');

const subjectTaskHeaderTitle = document.getElementById('subject-task-header-title');
const subjectProgressPercent = document.getElementById('subject-progress-percent');
const subjectTaskForm = document.getElementById('subject-task-form');
const subjectTaskInput = document.getElementById('subject-task-input');
const subjectTaskList = document.getElementById('subject-task-list');
const subjectNotesTextarea = document.getElementById('subject-notes');
const subjectStatPercent = document.getElementById('subject-stat-percent');
const subjectStatRemaining = document.getElementById('subject-stat-remaining');
const goToTimerBtn = document.getElementById('go-to-timer-btn');
const deleteSubjectBtn = document.getElementById('delete-subject-btn');

const addSubjectBtn = document.getElementById('add-subject-btn');
const subjectModal = document.getElementById('subject-modal');
const newSubjectNameInput = document.getElementById('new-subject-name');
const cancelSubjectBtn = document.getElementById('cancel-subject-btn');
const saveSubjectBtn = document.getElementById('save-subject-btn');

// Gemini AI DOM Elements
const geminiAuthPanel = document.getElementById('gemini-auth-panel');
const geminiChatPanel = document.getElementById('gemini-chat-panel');
const geminiApiKeyInput = document.getElementById('gemini-api-key-input');
const saveApiKeyBtn = document.getElementById('save-api-key-btn');
const deleteApiKeyBtn = document.getElementById('delete-api-key-btn');
const chatMessagesContainer = document.getElementById('chat-messages-container');
const chatInputForm = document.getElementById('chat-input-form');
const chatMessageInput = document.getElementById('chat-message-input');
const promptSuggestions = document.getElementById('prompt-suggestions');

// ==========================================
// Internal Application States
// ==========================================
let timerInterval = null;
let timeLeft = 25 * 60;
let isTimerRunning = false;

let currentYear = new Date().getFullYear();
let currentMonth = new Date().getMonth();
let selectedCalendarDate = '';
let activeSlotToConfigure = '';
let selectedEventToView = null;
let isGeminiSending = false;

const DEFAULT_TIME = 25 * 60;
const DAYS_OF_WEEK_ENG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const DAYS_OF_WEEK_KOR = ['월요일', '화요일', '수요일', '목요일', '금요일'];

// ==========================================
// Initialization
// ==========================================
function init() {
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    dateElement.textContent = new Date().toLocaleDateString('ko-KR', options);
    
    loadState();
    
    timeLeft = state.timerMinutes * 60;
    customTimeInput.value = state.timerMinutes;
    updateTimerDisplay();
    
    applyTheme(state.theme);
    setupEventListeners();
    
    renderSidebarSubjects();
    updateDashboardStats();
    renderDashboardTasks();
    renderDdays();
    updateFilterDropdown();
    generateTimetableGrid();
}

// ==========================================
// Theme Logic
// ==========================================
function applyTheme(theme) {
    if (theme === 'light') {
        bodyEl.classList.add('light-mode');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i> <span id="theme-text">라이트 모드</span>';
    } else {
        bodyEl.classList.remove('light-mode');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i> <span id="theme-text">다크 모드</span>';
    }
}

function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    saveState();
}

// ==========================================
// Navigation & Views
// ==========================================
function switchView(viewName) {
    state.currentView = viewName;
    saveState();
    
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    dashboardView.classList.add('hidden');
    timetableView.classList.add('hidden');
    calendarView.classList.add('hidden');
    dictionaryView.classList.add('hidden');
    geminiView.classList.add('hidden');
    subjectView.classList.add('hidden');
    
    if (viewName === 'dashboard') {
        navDashboard.classList.add('active');
        dashboardView.classList.remove('hidden');
        pageTitleEl.innerHTML = '안녕하세요, 학습자님! 👋';
        updateDashboardStats();
        renderDashboardTasks();
        renderDdays();
    } else if (viewName === 'timetable') {
        navTimetable.classList.add('active');
        timetableView.classList.remove('hidden');
        pageTitleEl.innerHTML = '<i class="fa-solid fa-table-cells"></i> 주간 시간표';
        renderTimetable();
    } else if (viewName === 'calendar') {
        navCalendar.classList.add('active');
        calendarView.classList.remove('hidden');
        pageTitleEl.innerHTML = '<i class="fa-solid fa-calendar"></i> 수행평가 달력';
        renderCalendar();
    } else if (viewName === 'dictionary') {
        navDictionary.classList.add('active');
        dictionaryView.classList.remove('hidden');
        pageTitleEl.innerHTML = '<i class="fa-solid fa-book-open"></i> 단어 사전';
        renderRecentSearches();
    } else if (viewName === 'gemini') {
        navGemini.classList.add('active');
        geminiView.classList.remove('hidden');
        pageTitleEl.innerHTML = '<i class="fa-solid fa-brain"></i> 제미나이 AI 튜터';
        renderGeminiView();
    } else if (viewName.startsWith('subject-')) {
        const subjectId = viewName.replace('subject-', '');
        const subject = state.subjects.find(s => s.id === subjectId);
        if (subject) {
            const subjectLi = document.getElementById(`nav-subj-${subjectId}`);
            if (subjectLi) subjectLi.classList.add('active');
            subjectView.classList.remove('hidden');
            pageTitleEl.innerHTML = `<i class="fa-solid fa-book-bookmark"></i> ${escapeHTML(subject.name)}`;
            renderSubjectPage(subject);
        } else {
            switchView('dashboard');
        }
    }
}

function renderSubjectPage(subject) {
    subjectTaskHeaderTitle.innerHTML = `<i class="fa-solid fa-clipboard-list"></i> ${escapeHTML(subject.name)} 할 일`;
    subjectNotesTextarea.value = subject.notes || '';
    renderSubjectTasks(subject.id);
    updateSubjectStats(subject.id);
}

// ==========================================
// Subject Management
// ==========================================
function openSubjectModal() {
    subjectModal.classList.remove('hidden');
    newSubjectNameInput.focus();
}

function closeSubjectModal() {
    subjectModal.classList.add('hidden');
    newSubjectNameInput.value = '';
}

function addSubject() {
    const name = newSubjectNameInput.value.trim();
    if (name) {
        const newSubject = { id: Date.now().toString(), name: name, notes: '' };
        state.subjects.push(newSubject);
        saveState();
        renderSidebarSubjects();
        updateFilterDropdown();
        closeSubjectModal();
        switchView(`subject-${newSubject.id}`);
    }
}

function deleteCurrentSubject() {
    if (!state.currentView.startsWith('subject-')) return;
    const subjectId = state.currentView.replace('subject-', '');
    const subject = state.subjects.find(s => s.id === subjectId);
    if (subject && confirm(`"${subject.name}" 과목을 삭제하시겠습니까?\n이 과목에 포함된 모든 시간표, 일정, 할 일도 함께 삭제됩니다.`)) {
        state.tasks = state.tasks.filter(t => t.subjectId !== subjectId);
        state.calendarEvents = state.calendarEvents.filter(e => e.subjectId !== subjectId);
        for (let key in state.timetable) {
            if (state.timetable[key] === subjectId) delete state.timetable[key];
        }
        state.subjects = state.subjects.filter(s => s.id !== subjectId);
        saveState();
        renderSidebarSubjects();
        updateFilterDropdown();
        switchView('dashboard');
    }
}

function renderSidebarSubjects() {
    subjectListEl.innerHTML = '';
    state.subjects.forEach(subject => {
        const li = document.createElement('li');
        li.id = `nav-subj-${subject.id}`;
        li.className = 'nav-item';
        li.innerHTML = `<div class="nav-text"><i class="fa-solid fa-book"></i> ${escapeHTML(subject.name)}</div>`;
        li.addEventListener('click', () => switchView(`subject-${subject.id}`));
        subjectListEl.appendChild(li);
    });
}

// ==========================================
// D-Day Logic
// ==========================================
function renderDdays() {
    ddayListEl.innerHTML = '';
    if (state.ddays.length === 0) {
        ddayListEl.innerHTML = '<li style="color: var(--text-muted); text-align: center; padding: 1.5rem; font-size: 0.9rem;">등록된 D-Day 일정이 없습니다.</li>';
        return;
    }
    const sorted = [...state.ddays].sort((a, b) => new Date(a.date) - new Date(b.date));
    sorted.forEach(dday => {
        const ddayDiff = calculateDdayDiff(dday.date);
        let badgeText = '';
        if (ddayDiff === 0) badgeText = 'D-Day';
        else if (ddayDiff > 0) badgeText = `D-${ddayDiff}`;
        else badgeText = `D+${Math.abs(ddayDiff)}`;
        const li = document.createElement('li');
        li.className = 'dday-item';
        li.innerHTML = `
            <div class="dday-info">
                <span class="dday-title">${escapeHTML(dday.title)}</span>
                <span class="dday-date">${dday.date}</span>
            </div>
            <div class="dday-badge-container">
                <span class="dday-badge">${badgeText}</span>
                <button class="delete-btn" onclick="deleteDday('${dday.id}')"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        ddayListEl.appendChild(li);
    });
}

function calculateDdayDiff(targetDateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(targetDateStr);
    target.setHours(0, 0, 0, 0);
    return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function openDdayModal() { ddayModal.classList.remove('hidden'); newDdayTitle.focus(); }
function closeDdayModal() { ddayModal.classList.add('hidden'); newDdayTitle.value = ''; newDdayDate.value = ''; }

function addDday() {
    const title = newDdayTitle.value.trim();
    const dateVal = newDdayDate.value;
    if (title && dateVal) {
        state.ddays.push({ id: Date.now().toString(), title, date: dateVal });
        saveState();
        renderDdays();
        closeDdayModal();
    }
}

function deleteDday(id) { state.ddays = state.ddays.filter(d => d.id !== id); saveState(); renderDdays(); }
window.deleteDday = function(id) { deleteDday(id); };

// ==========================================
// Timetable Logic
// ==========================================
function generateTimetableGrid() {
    timetableBody.innerHTML = '';
    for (let period = 1; period <= 8; period++) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="period-label">${period}교시</td>
            <td class="timetable-slot" data-day="Monday" data-period="${period}">-</td>
            <td class="timetable-slot" data-day="Tuesday" data-period="${period}">-</td>
            <td class="timetable-slot" data-day="Wednesday" data-period="${period}">-</td>
            <td class="timetable-slot" data-day="Thursday" data-period="${period}">-</td>
            <td class="timetable-slot" data-day="Friday" data-period="${period}">-</td>
        `;
        timetableBody.appendChild(tr);
    }
    document.querySelectorAll('.timetable-slot').forEach(td => {
        td.addEventListener('click', (e) => openTimetableModal(e.currentTarget.dataset.day, e.currentTarget.dataset.period));
    });
}

function renderTimetable() {
    document.querySelectorAll('.timetable-slot').forEach(td => {
        const key = `${td.dataset.day}-${td.dataset.period}`;
        const subjectId = state.timetable[key];
        if (subjectId) {
            const subject = state.subjects.find(s => s.id === subjectId);
            if (subject) { td.textContent = subject.name; td.style.color = 'var(--primary)'; return; }
        }
        td.textContent = '-';
        td.style.color = 'inherit';
    });
}

function openTimetableModal(day, period) {
    activeSlotToConfigure = `${day}-${period}`;
    const dayKor = DAYS_OF_WEEK_KOR[DAYS_OF_WEEK_ENG.indexOf(day)];
    timetableSlotInfo.textContent = `${dayKor} ${period}교시 수업을 배치해 주세요.`;
    timetableSubjectSelect.innerHTML = '';
    if (state.subjects.length === 0) {
        timetableSubjectSelect.innerHTML = '<option value="" disabled selected>먼저 과목을 추가해 주세요.</option>';
        saveTimetableBtn.disabled = true;
    } else {
        saveTimetableBtn.disabled = false;
        state.subjects.forEach(subj => {
            const opt = document.createElement('option');
            opt.value = subj.id; opt.textContent = subj.name;
            timetableSubjectSelect.appendChild(opt);
        });
        const currentAssign = state.timetable[activeSlotToConfigure];
        if (currentAssign) timetableSubjectSelect.value = currentAssign;
    }
    timetableModal.classList.remove('hidden');
}

function closeTimetableModal() { timetableModal.classList.add('hidden'); activeSlotToConfigure = ''; }

function saveTimetableSlot() {
    if (!activeSlotToConfigure) return;
    const selectedSubj = timetableSubjectSelect.value;
    if (selectedSubj) { state.timetable[activeSlotToConfigure] = selectedSubj; saveState(); renderTimetable(); closeTimetableModal(); }
}

function clearTimetableSlot() {
    if (!activeSlotToConfigure) return;
    delete state.timetable[activeSlotToConfigure]; saveState(); renderTimetable(); closeTimetableModal();
}

// ==========================================
// Calendar Logic
// ==========================================
function renderCalendar() {
    calendarMonthYear.textContent = `${currentYear}년 ${currentMonth + 1}월`;
    calendarDaysContainer.innerHTML = '';
    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
    const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();
    const prevMonthTotalDays = new Date(currentYear, currentMonth, 0).getDate();
    for (let x = firstDayIndex; x > 0; x--) {
        const dayNum = prevMonthTotalDays - x + 1;
        const dateStr = formatDateString(currentMonth === 0 ? currentYear - 1 : currentYear, currentMonth === 0 ? 11 : currentMonth - 1, dayNum);
        createCalendarDateCell(dayNum, true, dateStr);
    }
    for (let day = 1; day <= totalDays; day++) {
        createCalendarDateCell(day, false, formatDateString(currentYear, currentMonth, day));
    }
    const totalCellsFilled = firstDayIndex + totalDays;
    const nextMonthExcessCells = totalCellsFilled % 7 === 0 ? 0 : 7 - (totalCellsFilled % 7);
    for (let y = 1; y <= nextMonthExcessCells; y++) {
        const dateStr = formatDateString(currentMonth === 11 ? currentYear + 1 : currentYear, currentMonth === 11 ? 0 : currentMonth + 1, y);
        createCalendarDateCell(y, true, dateStr);
    }
}

function formatDateString(year, month, day) {
    return `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
}

function createCalendarDateCell(dayNum, isOtherMonth, dateStr) {
    const cell = document.createElement('div');
    cell.className = `calendar-date-cell ${isOtherMonth ? 'other-month' : ''}`;
    const today = new Date();
    const dateParts = dateStr.split('-').map(Number);
    const isToday = today.getFullYear() === dateParts[0] && today.getMonth() === (dateParts[1] - 1) && today.getDate() === dateParts[2];
    if (isToday && !isOtherMonth) cell.classList.add('today');
    const cellDate = new Date(dateStr);
    if (cellDate.getDay() === 0) cell.classList.add('sunday');
    if (cellDate.getDay() === 6) cell.classList.add('saturday');
    cell.innerHTML = `<span class="date-number">${dayNum}</span><div class="calendar-events-container" id="events-${dateStr}"></div>`;
    cell.addEventListener('click', (e) => { if (e.target.classList.contains('calendar-event-badge')) return; openCalendarEventModal(dateStr); });
    calendarDaysContainer.appendChild(cell);
    renderEventsInCell(dateStr);
}

function renderEventsInCell(dateStr) {
    const container = document.getElementById(`events-${dateStr}`);
    if (!container) return;
    state.calendarEvents.filter(e => e.date === dateStr).forEach(evt => {
        const badge = document.createElement('div');
        badge.className = 'calendar-event-badge';
        badge.textContent = evt.title;
        if (evt.subjectId && evt.subjectId !== 'none') {
            const subj = state.subjects.find(s => s.id === evt.subjectId);
            if (subj) { badge.style.background = 'var(--primary)'; badge.textContent = `[${subj.name}] ${evt.title}`; }
        } else { badge.style.background = 'var(--accent-purple)'; }
        badge.addEventListener('click', () => openEventDetailModal(evt));
        container.appendChild(badge);
    });
}

function openCalendarEventModal(dateStr) {
    selectedCalendarDate = dateStr;
    calendarModalTitle.textContent = `${dateStr} 수행평가/일정 등록`;
    calendarEventSubject.innerHTML = '<option value="none">과목 없음</option>';
    state.subjects.forEach(subj => { const opt = document.createElement('option'); opt.value = subj.id; opt.textContent = subj.name; calendarEventSubject.appendChild(opt); });
    calendarModal.classList.remove('hidden');
}

function closeCalendarEventModal() { calendarModal.classList.add('hidden'); calendarEventTitle.value = ''; selectedCalendarDate = ''; }

function addCalendarEvent() {
    const title = calendarEventTitle.value.trim();
    if (title && selectedCalendarDate) {
        state.calendarEvents.push({ id: Date.now().toString(), title, subjectId: calendarEventSubject.value, date: selectedCalendarDate });
        saveState(); renderCalendar(); closeCalendarEventModal();
    }
}

function openEventDetailModal(event) {
    selectedEventToView = event;
    detailEventDate.textContent = new Date(event.date).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
    detailModalTitle.textContent = event.title;
    if (event.subjectId && event.subjectId !== 'none') {
        const subj = state.subjects.find(s => s.id === event.subjectId);
        detailEventSubject.textContent = subj ? subj.name : '과목 정보 없음';
    } else { detailEventSubject.textContent = '과목 없음'; }
    eventDetailModal.classList.remove('hidden');
}

function closeEventDetailModal() { eventDetailModal.classList.add('hidden'); selectedEventToView = null; }

function deleteCalendarEvent() {
    if (selectedEventToView) {
        state.calendarEvents = state.calendarEvents.filter(e => e.id !== selectedEventToView.id);
        saveState(); renderCalendar(); closeEventDetailModal();
    }
}

// ==========================================
// Dictionary Search & Translation Logic
// ==========================================
function renderRecentSearches() {
    recentSearchTags.innerHTML = '';
    if (state.recentSearches.length === 0) {
        recentSearchTags.innerHTML = '<span style="color: var(--text-muted); font-size: 0.85rem;">기록 없음</span>';
        return;
    }
    state.recentSearches.forEach(word => {
        const span = document.createElement('span');
        span.className = 'recent-tag';
        span.innerHTML = `<span>${escapeHTML(word)}</span><button class="remove-tag-btn" data-word="${escapeHTML(word)}"><i class="fa-solid fa-xmark"></i></button>`;
        span.addEventListener('click', (e) => { if (e.target.closest('.remove-tag-btn')) return; dictionarySearchInput.value = word; searchDictionary(word); });
        span.querySelector('.remove-tag-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            state.recentSearches = state.recentSearches.filter(w => w !== e.currentTarget.dataset.word);
            saveState(); renderRecentSearches();
        });
        recentSearchTags.appendChild(span);
    });
}

function addRecentSearch(word) {
    word = word.toLowerCase().trim();
    state.recentSearches = state.recentSearches.filter(w => w !== word);
    state.recentSearches.unshift(word);
    if (state.recentSearches.length > 10) state.recentSearches.pop();
    saveState(); renderRecentSearches();
}

// Google Translation Helper
async function translateText(text, fromLang = 'auto', toLang = 'ko') {
    try {
        const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${fromLang}&tl=${toLang}&dt=t&q=${encodeURIComponent(text)}`);
        if (!response.ok) throw new Error('Translation failed');
        const data = await response.json();
        return data[0][0][0];
    } catch (e) { console.error('Translation error', e); return null; }
}

// ==========================================
// Multi-Stage Korean Dictionary Search
// ==========================================

// Step 1: Search Wiktionary for the best matching page title
async function searchWiktionaryTitle(word) {
    try {
        const url = `https://ko.wiktionary.org/w/api.php?action=query&format=json&list=search&srsearch=${encodeURIComponent(word)}&srlimit=5&origin=*`;
        const response = await fetch(url);
        if (!response.ok) return null;
        const data = await response.json();
        if (data.query && data.query.search && data.query.search.length > 0) {
            return data.query.search[0].title;
        }
        return null;
    } catch (e) { console.error('Wiktionary search error', e); return null; }
}

// Step 2: Fetch the extract (definition) from a specific Wiktionary page
async function fetchWiktionaryExtract(title) {
    try {
        const url = `https://ko.wiktionary.org/w/api.php?action=query&format=json&prop=extracts&exintro=true&explaintext=true&titles=${encodeURIComponent(title)}&origin=*`;
        const response = await fetch(url);
        if (!response.ok) return null;
        const data = await response.json();
        const pages = data.query.pages;
        const pageId = Object.keys(pages)[0];
        if (pageId === '-1') return null;
        return { title: pages[pageId].title, extract: pages[pageId].extract };
    } catch (e) { console.error('Wiktionary extract error', e); return null; }
}

// Step 3: Combined multi-stage Wiktionary lookup
async function fetchWiktionaryDefinition(word) {
    // First try direct page lookup
    let result = await fetchWiktionaryExtract(word);
    if (result && result.extract && result.extract.trim().length > 5) {
        return result;
    }
    // If direct lookup fails, use search API to find best title
    const bestTitle = await searchWiktionaryTitle(word);
    if (bestTitle) {
        result = await fetchWiktionaryExtract(bestTitle);
        if (result && result.extract && result.extract.trim().length > 5) {
            return result;
        }
    }
    return null;
}

// Step 4: Wikipedia fallback search
async function fetchWikipediaDefinition(word) {
    try {
        const searchUrl = `https://ko.wikipedia.org/w/api.php?action=query&format=json&list=search&srsearch=${encodeURIComponent(word)}&srlimit=3&origin=*`;
        const searchRes = await fetch(searchUrl);
        if (!searchRes.ok) return null;
        const searchData = await searchRes.json();
        if (!searchData.query || !searchData.query.search || searchData.query.search.length === 0) return null;
        const bestTitle = searchData.query.search[0].title;
        const extractUrl = `https://ko.wikipedia.org/w/api.php?action=query&format=json&prop=extracts&exintro=true&explaintext=true&exsentences=3&titles=${encodeURIComponent(bestTitle)}&origin=*`;
        const extractRes = await fetch(extractUrl);
        if (!extractRes.ok) return null;
        const extractData = await extractRes.json();
        const pages = extractData.query.pages;
        const pageId = Object.keys(pages)[0];
        if (pageId === '-1') return null;
        return { title: pages[pageId].title, extract: pages[pageId].extract, source: 'wikipedia' };
    } catch (e) { console.error('Wikipedia search error', e); return null; }
}

async function searchDictionary(word) {
    if (!word) return;
    dictionaryPlaceholder.classList.add('hidden');
    dictionaryResultBody.classList.add('hidden');
    dictionaryLoader.classList.remove('hidden');
    const containsKorean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(word);
    try {
        let englishWord = '';
        let koreanTranslation = '';
        let koreanDefinition = null;
        let dictionaryData = null;

        if (containsKorean) {
            // Korean word pipeline: translate + wiktionary in parallel
            const [translatedWord, wiktResult] = await Promise.all([
                translateText(word, 'ko', 'en'),
                fetchWiktionaryDefinition(word)
            ]);
            englishWord = translatedWord ? translatedWord.toLowerCase().trim() : '';
            koreanDefinition = wiktResult;
            // Wikipedia fallback
            if (!koreanDefinition) {
                koreanDefinition = await fetchWikipediaDefinition(word);
            }
            // Fetch English dictionary for translated word
            if (englishWord) {
                try {
                    const dictRes = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(englishWord)}`);
                    if (dictRes.ok) { dictionaryData = (await dictRes.json())[0]; }
                } catch (e) { console.error('Eng dict error', e); }
            }
        } else {
            // English word pipeline
            englishWord = word.toLowerCase().trim();
            koreanTranslation = await translateText(word, 'en', 'ko');
            try {
                const dictRes = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(englishWord)}`);
                if (dictRes.ok) { dictionaryData = (await dictRes.json())[0]; }
            } catch (e) { console.error('Eng dict error', e); }
        }

        if (containsKorean) {
            renderKoreanWordResult(word, englishWord, koreanDefinition, dictionaryData);
        } else {
            if (!dictionaryData && !koreanTranslation) throw new Error('No results');
            renderEnglishWordResult(englishWord, koreanTranslation, dictionaryData);
        }
        addRecentSearch(word);
    } catch (error) {
        renderDictionaryError(word);
    } finally {
        dictionaryLoader.classList.add('hidden');
    }
}

function renderEnglishWordResult(word, translation, dictionaryData) {
    dictionaryResultBody.innerHTML = '';
    dictionaryResultBody.classList.remove('hidden');
    let phonetic = '', audioUrl = '';
    if (dictionaryData) {
        phonetic = dictionaryData.phonetic || '';
        if (dictionaryData.phonetics && dictionaryData.phonetics.length > 0) {
            const ap = dictionaryData.phonetics.find(p => p.audio && p.audio !== '');
            if (ap) audioUrl = ap.audio;
        }
    }
    let audioButtonHTML = audioUrl ? `<button class="audio-btn" onclick="playAudio('${audioUrl}')" title="발음 듣기"><i class="fa-solid fa-volume-high"></i></button>` : '';
    dictionaryResultBody.innerHTML += `
        <div class="word-header-container">
            <div class="word-main-info">
                <span class="word-title">${escapeHTML(word)}</span>
                ${phonetic ? `<span class="word-phonetic">${escapeHTML(phonetic)}</span>` : ''}
                ${translation ? `<h3 class="translation-title">${escapeHTML(translation)}</h3>` : ''}
            </div>
            ${audioButtonHTML}
        </div>
    `;
    if (dictionaryData && dictionaryData.meanings) {
        dictionaryData.meanings.forEach(meaning => {
            let defsHTML = '';
            meaning.definitions.slice(0, 3).forEach(def => {
                defsHTML += `<li class="definition-item"><span>${escapeHTML(def.definition)}</span>${def.example ? `<span class="definition-example">"${escapeHTML(def.example)}"</span>` : ''}</li>`;
            });
            let synHTML = '';
            if (meaning.synonyms && meaning.synonyms.length > 0) {
                synHTML = `<div class="synonyms-box"><strong>유의어:</strong> ${meaning.synonyms.slice(0, 4).map(s => `<span class="synonym-tag">${escapeHTML(s)}</span>`).join(', ')}</div>`;
            }
            dictionaryResultBody.innerHTML += `<div class="meaning-block"><span class="meaning-part">${escapeHTML(meaning.partOfSpeech)}</span><ul class="definition-list">${defsHTML}</ul>${synHTML}</div>`;
        });
    }
    renderPortalsShortcuts(word);
}

function renderKoreanWordResult(word, englishTranslation, koreanDefinition, dictionaryData) {
    dictionaryResultBody.innerHTML = '';
    dictionaryResultBody.classList.remove('hidden');
    let phonetic = '', audioUrl = '';
    if (dictionaryData) {
        phonetic = dictionaryData.phonetic || '';
        if (dictionaryData.phonetics && dictionaryData.phonetics.length > 0) {
            const ap = dictionaryData.phonetics.find(p => p.audio && p.audio !== '');
            if (ap) audioUrl = ap.audio;
        }
    }
    let audioButtonHTML = audioUrl ? `<button class="audio-btn" onclick="playAudio('${audioUrl}')" title="영어 발음 듣기"><i class="fa-solid fa-volume-high"></i></button>` : '';
    dictionaryResultBody.innerHTML += `
        <div class="word-header-container">
            <div class="word-main-info">
                <span class="word-title">${escapeHTML(word)}</span>
                ${englishTranslation ? `<h3 class="translation-title">${escapeHTML(englishTranslation)}</h3>` : ''}
                ${phonetic ? `<span class="word-phonetic">${escapeHTML(phonetic)}</span>` : ''}
            </div>
            ${audioButtonHTML}
        </div>
    `;

    // Korean definition block from Wiktionary/Wikipedia
    if (koreanDefinition) {
        const sourceLabel = koreanDefinition.source === 'wikipedia' ? '위키백과' : '위키낱말사전';
        const matchedTitle = koreanDefinition.title || word;
        const cleanDefText = koreanDefinition.extract.replace(/\s+/g, ' ').trim();
        const displayText = cleanDefText.length > 600 ? cleanDefText.substring(0, 600) + '...' : cleanDefText;
        dictionaryResultBody.innerHTML += `
            <div class="korean-definition-block">
                <span class="korean-definition-title"><i class="fa-solid fa-bookmark"></i> 국어사전 의미 — ${escapeHTML(matchedTitle)}</span>
                <p class="korean-definition-text">${escapeHTML(displayText)}</p>
                <span class="translation-sub">* ${sourceLabel} 발췌</span>
            </div>
        `;
    }

    // English translation details
    if (dictionaryData && dictionaryData.meanings) {
        dictionaryResultBody.innerHTML += `<h3 style="font-size: 1.1rem; font-weight: 600; margin-top: 1rem;"><i class="fa-solid fa-circle-question"></i> "${escapeHTML(englishTranslation)}"의 영어 영영 정의</h3>`;
        dictionaryData.meanings.forEach(meaning => {
            let defsHTML = '';
            meaning.definitions.slice(0, 2).forEach(def => {
                defsHTML += `<li class="definition-item"><span>${escapeHTML(def.definition)}</span>${def.example ? `<span class="definition-example">"${escapeHTML(def.example)}"</span>` : ''}</li>`;
            });
            dictionaryResultBody.innerHTML += `<div class="meaning-block"><span class="meaning-part">${escapeHTML(meaning.partOfSpeech)}</span><ul class="definition-list">${defsHTML}</ul></div>`;
        });
    }
    renderPortalsShortcuts(word);
}

function renderPortalsShortcuts(word) {
    dictionaryResultBody.innerHTML += `
        <div class="external-search-box">
            <h4>포털 사전에서 자세히 검색하기</h4>
            <div class="external-links">
                <a href="https://en.dict.naver.com/#/search?query=${encodeURIComponent(word)}" target="_blank" class="external-link"><i class="fa-solid fa-arrow-up-right-from-square"></i> 네이버 영어사전</a>
                <a href="https://ko.dict.naver.com/#/search?query=${encodeURIComponent(word)}" target="_blank" class="external-link"><i class="fa-solid fa-arrow-up-right-from-square"></i> 네이버 국어사전</a>
                <a href="https://dict.daum.net/search.do?q=${encodeURIComponent(word)}" target="_blank" class="external-link"><i class="fa-solid fa-arrow-up-right-from-square"></i> 다음 사전</a>
            </div>
        </div>
    `;
}

function renderDictionaryError(word) {
    dictionaryResultBody.innerHTML = `
        <div class="result-placeholder" style="align-self: center; text-align: center;">
            <i class="fa-solid fa-triangle-exclamation" style="font-size: 3rem; color: var(--accent-red); margin-bottom: 1.5rem;"></i>
            <h3 style="margin-bottom: 0.5rem; color: var(--text-main);">"${escapeHTML(word)}"을(를) 찾을 수 없습니다.</h3>
            <p style="color: var(--text-muted); margin-bottom: 1.5rem; font-size: 0.95rem;">네트워크 상태를 확인하시거나 철자가 올바른지 체크해 주세요.</p>
            <div class="external-search-box" style="align-items: center;">
                <h4 style="margin-bottom: 0.5rem;">외부 포털 사전을 바로 이용해보세요:</h4>
                <div class="external-links" style="justify-content: center;">
                    <a href="https://en.dict.naver.com/#/search?query=${encodeURIComponent(word)}" target="_blank" class="external-link"><i class="fa-solid fa-arrow-up-right-from-square"></i> 네이버 영어사전</a>
                    <a href="https://ko.dict.naver.com/#/search?query=${encodeURIComponent(word)}" target="_blank" class="external-link"><i class="fa-solid fa-arrow-up-right-from-square"></i> 네이버 국어사전</a>
                    <a href="https://dict.daum.net/search.do?q=${encodeURIComponent(word)}" target="_blank" class="external-link"><i class="fa-solid fa-arrow-up-right-from-square"></i> 다음 사전</a>
                </div>
            </div>
        </div>
    `;
    dictionaryResultBody.classList.remove('hidden');
}

window.playAudio = function(url) {
    const audio = new Audio(url);
    audio.play().catch(err => { console.error('Audio play failed', err); alert('발음 음원을 가져오지 못했습니다.'); });
};

// ==========================================
// Task Logic
// ==========================================
function addTask(text, subjectId = null) {
    if (!text) return;
    state.tasks.push({ id: Date.now().toString(), text, completed: false, subjectId });
    saveState();
    if (state.currentView === 'dashboard') { renderDashboardTasks(); updateDashboardStats(); }
    else if (state.currentView.startsWith('subject-')) { renderSubjectTasks(subjectId); updateSubjectStats(subjectId); }
}

function toggleTask(id) {
    const task = state.tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed; saveState();
        if (state.currentView === 'dashboard') { renderDashboardTasks(); updateDashboardStats(); }
        else if (state.currentView.startsWith('subject-')) {
            const sid = state.currentView.replace('subject-', '');
            renderSubjectTasks(sid); updateSubjectStats(sid);
        }
    }
}
window.toggleTaskGlobal = function(id) { toggleTask(id); };

function deleteTask(id) {
    state.tasks = state.tasks.filter(t => t.id !== id); saveState();
    if (state.currentView === 'dashboard') { renderDashboardTasks(); updateDashboardStats(); }
    else if (state.currentView.startsWith('subject-')) {
        const sid = state.currentView.replace('subject-', '');
        renderSubjectTasks(sid); updateSubjectStats(sid);
    }
}
window.deleteTaskGlobal = function(id) { deleteTask(id); };

function renderDashboardTasks() {
    dashboardTaskList.innerHTML = '';
    const filter = taskFilterSubject.value;
    let filteredTasks = state.tasks;
    if (filter === 'none') filteredTasks = state.tasks.filter(t => !t.subjectId);
    else if (filter !== 'all') filteredTasks = state.tasks.filter(t => t.subjectId === filter);
    if (filteredTasks.length === 0) {
        dashboardTaskList.innerHTML = '<li style="color: var(--text-muted); text-align: center; padding: 1.5rem;">등록된 할 일이 없습니다.</li>';
        return;
    }
    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        let tagHTML = '';
        if (task.subjectId) { const subj = state.subjects.find(s => s.id === task.subjectId); if (subj) tagHTML = `<span class="task-tag">${escapeHTML(subj.name)}</span>`; }
        li.innerHTML = `
            <div class="task-content">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTaskGlobal('${task.id}')">
                <span class="task-text">${escapeHTML(task.text)}</span>${tagHTML}
            </div>
            <button class="delete-btn" onclick="deleteTaskGlobal('${task.id}')"><i class="fa-solid fa-trash"></i></button>
        `;
        dashboardTaskList.appendChild(li);
    });
}

function renderSubjectTasks(subjectId) {
    subjectTaskList.innerHTML = '';
    const filteredTasks = state.tasks.filter(t => t.subjectId === subjectId);
    if (filteredTasks.length === 0) {
        subjectTaskList.innerHTML = '<li style="color: var(--text-muted); text-align: center; padding: 1.5rem;">이 과목에 할 일을 추가해 보세요!</li>';
        return;
    }
    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="task-content">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTaskGlobal('${task.id}')">
                <span class="task-text">${escapeHTML(task.text)}</span>
            </div>
            <button class="delete-btn" onclick="deleteTaskGlobal('${task.id}')"><i class="fa-solid fa-trash"></i></button>
        `;
        subjectTaskList.appendChild(li);
    });
}

function updateDashboardStats() {
    const total = state.tasks.length;
    const completed = state.tasks.filter(t => t.completed).length;
    const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
    totalTasksEl.textContent = total;
    completedTasksEl.textContent = completed;
    progressPercentEl.textContent = progress;
    focusTimeEl.textContent = state.totalFocusMinutes;
}

function updateSubjectStats(subjectId) {
    const subjectTasks = state.tasks.filter(t => t.subjectId === subjectId);
    const total = subjectTasks.length;
    const completed = subjectTasks.filter(t => t.completed).length;
    const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
    subjectProgressPercent.textContent = progress;
    subjectStatPercent.textContent = `${progress}%`;
    subjectStatRemaining.textContent = `${total - completed}개`;
}

function updateFilterDropdown() {
    const currentVal = taskFilterSubject.value;
    taskFilterSubject.innerHTML = '<option value="all">모든 과목</option><option value="none">과목 없음</option>';
    state.subjects.forEach(subj => { const opt = document.createElement('option'); opt.value = subj.id; opt.textContent = subj.name; taskFilterSubject.appendChild(opt); });
    taskFilterSubject.value = currentVal;
}

// ==========================================
// Timer Logic
// ==========================================
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (!isTimerRunning) {
        isTimerRunning = true;
        timerSection.classList.add('timer-running');
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'flex';
        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay();
                if (timeLeft % 60 === 0) { state.totalFocusMinutes++; focusTimeEl.textContent = state.totalFocusMinutes; saveState(); }
            } else {
                clearInterval(timerInterval);
                isTimerRunning = false;
                timerSection.classList.remove('timer-running');
                alert('⏰ 설정한 집중 시간이 끝났습니다! 수고하셨습니다. 잠시 휴식해 주세요!');
                timeLeft = state.timerMinutes * 60;
                updateTimerDisplay();
                startBtn.style.display = 'flex';
                pauseBtn.style.display = 'none';
            }
        }, 1000);
    }
}

function pauseTimer() {
    if (isTimerRunning) {
        clearInterval(timerInterval); isTimerRunning = false;
        timerSection.classList.remove('timer-running');
        startBtn.style.display = 'flex'; pauseBtn.style.display = 'none';
    }
}

function resetTimer() {
    clearInterval(timerInterval); isTimerRunning = false;
    timerSection.classList.remove('timer-running');
    timeLeft = state.timerMinutes * 60; updateTimerDisplay();
    startBtn.style.display = 'flex'; pauseBtn.style.display = 'none';
}

function applyCustomTimer() {
    const customMin = parseInt(customTimeInput.value);
    if (customMin && customMin >= 1 && customMin <= 180) {
        state.timerMinutes = customMin; saveState(); resetTimer();
        timerSettingsPanel.classList.add('hidden');
    } else { alert('1분에서 180분 사이의 정수를 입력해 주세요.'); }
}

// ==========================================
// Gemini AI Logic
// ==========================================
function renderGeminiView() {
    if (state.geminiApiKey) {
        geminiAuthPanel.classList.add('hidden');
        geminiChatPanel.classList.remove('hidden');
        renderChatHistory();
        scrollChatToBottom();
    } else {
        geminiAuthPanel.classList.remove('hidden');
        geminiChatPanel.classList.add('hidden');
    }
}

function saveGeminiApiKey() {
    const key = geminiApiKeyInput.value.trim();
    if (!key) { alert('API 키를 입력해 주세요.'); return; }
    state.geminiApiKey = key;
    saveState();
    geminiApiKeyInput.value = '';
    renderGeminiView();
}

function deleteGeminiApiKey() {
    if (confirm('API 키를 삭제하시겠습니까? 대화 기록도 함께 초기화됩니다.')) {
        state.geminiApiKey = '';
        state.chatHistory = [];
        saveState();
        renderGeminiView();
    }
}

function renderChatHistory() {
    chatMessagesContainer.innerHTML = '';
    // Greeting bubble
    const greeting = document.createElement('div');
    greeting.className = 'chat-bubble ai';
    greeting.innerHTML = '안녕하세요! StudySync AI 학습 튜터 제미나이입니다. ✏️<br>과제 설명, 개념 탐구, 영어 작문 등 궁금한 부분을 물어보시면 친절히 설명해 드릴게요!';
    chatMessagesContainer.appendChild(greeting);
    // Saved history
    state.chatHistory.forEach(msg => {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${msg.role}`;
        if (msg.role === 'ai') { bubble.innerHTML = parseMarkdown(msg.text); }
        else { bubble.textContent = msg.text; }
        chatMessagesContainer.appendChild(bubble);
    });
}

function scrollChatToBottom() {
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

async function sendGeminiMessage(userMessage) {
    if (!userMessage.trim() || isGeminiSending) return;
    isGeminiSending = true;

    // Add user bubble
    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble user';
    userBubble.textContent = userMessage;
    chatMessagesContainer.appendChild(userBubble);

    // Save user message
    state.chatHistory.push({ role: 'user', text: userMessage });
    saveState();

    // Show typing indicator
    const typingEl = document.createElement('div');
    typingEl.className = 'typing-indicator';
    typingEl.innerHTML = '<span></span><span></span><span></span>';
    chatMessagesContainer.appendChild(typingEl);
    scrollChatToBottom();

    const sendBtn = chatInputForm.querySelector('.chat-send-btn');
    sendBtn.disabled = true;

    try {
        // Build conversation context (last 10 messages)
        const recentHistory = state.chatHistory.slice(-10);
        const contents = [];

        // System instruction context
        contents.push({ role: 'user', parts: [{ text: '당신은 StudySync 앱에 내장된 친절한 한국어 학습 도우미 AI입니다. 학생의 공부와 관련된 모든 질문에 친절하고 상세하게 한국어로 답변합니다. 학습 계획, 과목 공부법, 작문 첨삭, 개념 설명 등을 도와줍니다.' }] });
        contents.push({ role: 'model', parts: [{ text: '네, 알겠습니다! 학습 도우미 AI로서 최선을 다해 도와드리겠습니다. 무엇이든 질문해 주세요!' }] });

        recentHistory.forEach(msg => {
            contents.push({ role: msg.role === 'user' ? 'user' : 'model', parts: [{ text: msg.text }] });
        });

        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${state.geminiApiKey}`;

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents })
        });

        if (typingEl.parentNode) typingEl.remove();

        if (!response.ok) {
            let errMsg = 'API 요청 실패';
            if (response.status === 400) errMsg = 'API 키가 올바르지 않습니다. 설정에서 확인해 주세요.';
            else if (response.status === 429) errMsg = 'API 사용 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.';
            else { try { const errData = await response.json(); if (errData.error) errMsg = errData.error.message || errMsg; } catch(e){} }
            throw new Error(errMsg);
        }

        const data = await response.json();
        let aiText = '';
        if (data.candidates && data.candidates.length > 0 && data.candidates[0].content) {
            aiText = data.candidates[0].content.parts.map(p => p.text).join('');
        } else {
            aiText = '죄송합니다. 응답을 생성하지 못했습니다. 다시 질문해 주세요.';
        }

        // Add AI bubble
        const aiBubble = document.createElement('div');
        aiBubble.className = 'chat-bubble ai';
        aiBubble.innerHTML = parseMarkdown(aiText);
        chatMessagesContainer.appendChild(aiBubble);

        state.chatHistory.push({ role: 'ai', text: aiText });
        if (state.chatHistory.length > 50) state.chatHistory = state.chatHistory.slice(-50);
        saveState();

    } catch (error) {
        if (typingEl.parentNode) typingEl.remove();
        const errorBubble = document.createElement('div');
        errorBubble.className = 'chat-bubble ai';
        errorBubble.innerHTML = `<span style="color: var(--accent-red);"><i class="fa-solid fa-circle-exclamation"></i> 오류: ${escapeHTML(error.message)}</span>`;
        chatMessagesContainer.appendChild(errorBubble);
    } finally {
        isGeminiSending = false;
        sendBtn.disabled = false;
        scrollChatToBottom();
    }
}

// Simple Markdown parser for AI responses
function parseMarkdown(text) {
    if (!text) return '';
    let html = escapeHTML(text);
    // Code blocks
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Bold
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Italic
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    // Headers
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
    // Unordered lists
    html = html.replace(/^[\-\*] (.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');
    // Ordered lists
    html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');
    // Line breaks
    html = html.replace(/\n/g, '<br>');
    // Clean up
    html = html.replace(/<br>(<\/?(?:h[1-6]|ul|ol|li|pre|code|blockquote)>)/g, '$1');
    html = html.replace(/(<\/?(?:h[1-6]|ul|ol|li|pre|code|blockquote)>)<br>/g, '$1');
    return html;
}

// ==========================================
// Event Listeners Setup
// ==========================================
function setupEventListeners() {
    navDashboard.addEventListener('click', () => switchView('dashboard'));
    navTimetable.addEventListener('click', () => switchView('timetable'));
    navCalendar.addEventListener('click', () => switchView('calendar'));
    navDictionary.addEventListener('click', () => switchView('dictionary'));
    navGemini.addEventListener('click', () => switchView('gemini'));

    themeToggleBtn.addEventListener('click', toggleTheme);

    addSubjectBtn.addEventListener('click', openSubjectModal);
    cancelSubjectBtn.addEventListener('click', closeSubjectModal);
    saveSubjectBtn.addEventListener('click', addSubject);
    subjectModal.addEventListener('click', (e) => { if (e.target === subjectModal) closeSubjectModal(); });

    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);
    timerSettingsBtn.addEventListener('click', () => timerSettingsPanel.classList.toggle('hidden'));
    applyTimeBtn.addEventListener('click', applyCustomTimer);
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', (e) => { customTimeInput.value = e.target.dataset.time; applyCustomTimer(); });
    });

    deleteSubjectBtn.addEventListener('click', deleteCurrentSubject);
    goToTimerBtn.addEventListener('click', () => { switchView('dashboard'); timerSection.scrollIntoView({ behavior: 'smooth' }); });

    subjectNotesTextarea.addEventListener('input', () => {
        if (state.currentView.startsWith('subject-')) {
            const subjectId = state.currentView.replace('subject-', '');
            const subject = state.subjects.find(s => s.id === subjectId);
            if (subject) { subject.notes = subjectNotesTextarea.value; saveState(); }
        }
    });

    taskFilterSubject.addEventListener('change', renderDashboardTasks);

    subjectTaskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = subjectTaskInput.value.trim();
        if (text && state.currentView.startsWith('subject-')) {
            addTask(text, state.currentView.replace('subject-', ''));
            subjectTaskInput.value = '';
        }
    });

    addDdayBtn.addEventListener('click', openDdayModal);
    cancelDdayBtn.addEventListener('click', closeDdayModal);
    saveDdayBtn.addEventListener('click', addDday);
    ddayModal.addEventListener('click', (e) => { if (e.target === ddayModal) closeDdayModal(); });

    cancelTimetableBtn.addEventListener('click', closeTimetableModal);
    saveTimetableBtn.addEventListener('click', saveTimetableSlot);
    clearSlotBtn.addEventListener('click', clearTimetableSlot);
    timetableModal.addEventListener('click', (e) => { if (e.target === timetableModal) closeTimetableModal(); });

    prevMonthBtn.addEventListener('click', () => { currentMonth--; if (currentMonth < 0) { currentMonth = 11; currentYear--; } renderCalendar(); });
    nextMonthBtn.addEventListener('click', () => { currentMonth++; if (currentMonth > 11) { currentMonth = 0; currentYear++; } renderCalendar(); });

    cancelCalendarBtn.addEventListener('click', closeCalendarEventModal);
    saveCalendarBtn.addEventListener('click', addCalendarEvent);
    calendarModal.addEventListener('click', (e) => { if (e.target === calendarModal) closeCalendarEventModal(); });

    closeDetailBtn.addEventListener('click', closeEventDetailModal);
    deleteEventBtn.addEventListener('click', deleteCalendarEvent);
    eventDetailModal.addEventListener('click', (e) => { if (e.target === eventDetailModal) closeEventDetailModal(); });

    // Dictionary
    dictionarySearchForm.addEventListener('submit', (e) => { e.preventDefault(); const word = dictionarySearchInput.value.trim(); if (word) searchDictionary(word); });

    // Gemini AI
    saveApiKeyBtn.addEventListener('click', saveGeminiApiKey);
    deleteApiKeyBtn.addEventListener('click', deleteGeminiApiKey);
    chatInputForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = chatMessageInput.value.trim();
        if (msg) { chatMessageInput.value = ''; sendGeminiMessage(msg); }
    });
    document.querySelectorAll('.suggestion-card').forEach(card => {
        card.addEventListener('click', () => { const prompt = card.dataset.prompt; if (prompt) { chatMessageInput.value = ''; sendGeminiMessage(prompt); } });
    });
}

// ==========================================
// Storage / Loader
// ==========================================
function saveState() {
    localStorage.setItem('studySyncStateExtendedV5', JSON.stringify(state));
}

function loadState() {
    let saved = localStorage.getItem('studySyncStateExtendedV5');
    if (!saved) saved = localStorage.getItem('studySyncStateExtendedV4');
    if (saved) {
        try {
            const loaded = JSON.parse(saved);
            state = { ...state, ...loaded };
            saveState();
        } catch (e) { console.error('Failed to load local state', e); }
    }
}

function escapeHTML(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Kickstart
init();
switchView(state.currentView);
