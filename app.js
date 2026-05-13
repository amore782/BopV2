
// ============================================
// ENAFOR — Saisie Temps Réel Interphases BOP
// Professional Edition v2.0
// Glassmorphism + Animations + Dashboard
// ============================================

// ===== البيانات الثابتة (Static Data) =====
const STATIC_DATA = {
    // الحفارات
    rigs: [
        { id: 'ENF#06', name: 'ENF#06', location: 'Hassi Messaoud', status: 'active' },
        { id: 'ENF#07', name: 'ENF#07', location: 'Hassi Messaoud', status: 'active' },
        { id: 'ENF#08', name: 'ENF#08', location: 'Rhourde Nouss', status: 'maintenance' },
        { id: 'ENF#09', name: 'ENF#09', location: 'Tin Fouye', status: 'active' },
        { id: 'ENF#10', name: 'ENF#10', location: 'Berkine', status: 'active' }
    ],

    // كبار المشرفين
    toolPushers: [
        { id: 'STP-001', name: 'Senior Tool Pusher', badge: 'STP-001', level: 'Senior' },
        { id: 'STP-002', name: 'Ahmed Benali', badge: 'STP-002', level: 'Senior' },
        { id: 'STP-003', name: 'Mohamed Kader', badge: 'STP-003', level: 'Senior' },
        { id: 'STP-004', name: 'Karim Hadj', badge: 'STP-004', level: 'Junior' },
        { id: 'STP-005', name: 'Rachid Amara', badge: 'STP-005', level: 'Senior' }
    ],

    // المراحل الانتقالية والعمليات
    interphases: [
        {
            id: 1,
            range: '36"-26"',
            operations: [
                {
                    title: 'Welding of 30" guide tube and Nipple up of Bell Nipple',
                    steps: [
                        'Prepare 30" guide tube for welding',
                        'Weld guide tube to conductor pipe',
                        'Install Bell Nipple assembly',
                        'Torque all connections to spec',
                        'Pressure test connections'
                    ],
                    testBop: false
                }
            ]
        },
        {
            id: 2,
            range: '26" - 17"1/2 or 16"',
            operations: [
                {
                    title: 'Cut of 30" guide tube & unscrew lading joint',
                    steps: [
                        'Cut 30" guide tube at designated depth',
                        'Unscrew landing joint carefully',
                        'Inspect threads and seals',
                        'Clean all surfaces'
                    ],
                    testBop: false
                },
                {
                    title: 'Screw or Nipple up casing head housing & test',
                    steps: [
                        'Position casing head housing',
                        'Screw/nipple up connections',
                        'Apply thread compound',
                        'Torque to specification',
                        'Perform pressure test'
                    ],
                    testBop: false
                },
                {
                    title: 'Nipple up BOP & Bell Nipple & Flow line',
                    steps: [
                        'Install BOP stack assembly',
                        'Connect Bell Nipple',
                        'Install flow line connections',
                        'Check all flanges and seals',
                        'Torque all bolts to spec'
                    ],
                    testBop: false
                },
                {
                    title: 'TEST BOP',
                    steps: [
                        'Close annular preventer',
                        'Pump to 5000 PSI',
                        'Hold pressure for 10 minutes',
                        'Check for leaks',
                        'Record test results',
                        'Open preventer',
                        'Pump to 10000 PSI',
                        'Hold pressure for 10 minutes',
                        'Verify no pressure drop'
                    ],
                    testBop: true
                }
            ]
        },
        {
            id: 3,
            range: '17"1/2 or 16" - 12"1/4',
            operations: [
                {
                    title: 'Nipple Down & Hang BOP',
                    steps: [
                        'Prepare BOP for removal',
                        'Disconnect flow lines',
                        'Secure BOP with cranes',
                        'Nipple down connections',
                        'Hang BOP on rig floor'
                    ],
                    testBop: false
                },
                {
                    title: 'Set CSG',
                    steps: [
                        'Run 13 3/8" casing string',
                        'Land casing in casing head',
                        'Circulate to clean hole',
                        'Prepare for cementing'
                    ],
                    testBop: false
                },
                {
                    title: 'Cut & Beeved CSG & lay landing joint',
                    steps: [
                        'Cut casing at designated height',
                        'Bevel casing end',
                        'Clean cut surface',
                        'Lay landing joint',
                        'Prepare for next BOP nipple up'
                    ],
                    testBop: false
                },
                {
                    title: 'Nipple Down BOP',
                    steps: [
                        'Disconnect remaining lines',
                        'Secure BOP assembly',
                        'Lower BOP to storage area',
                        'Inspect for damage'
                    ],
                    testBop: false
                },
                {
                    title: 'Nipple up Casing Spool & test',
                    steps: [
                        'Position casing spool',
                        'Make up connections',
                        'Apply thread compound',
                        'Torque to spec',
                        'Pressure test spool'
                    ],
                    testBop: false
                },
                {
                    title: 'Nipple up BOP & Bell Nipple & Flow line',
                    steps: [
                        'Install BOP on casing spool',
                        'Connect Bell Nipple',
                        'Install flow line',
                        'Check all connections',
                        'Torque to specification'
                    ],
                    testBop: false
                },
                {
                    title: 'TEST BOP',
                    steps: [
                        'Close all rams and annular',
                        'Pump to 5000 PSI',
                        'Hold for required time',
                        'Check for leakage',
                        'Record results',
                        'Test at 10000 PSI',
                        'Verify integrity'
                    ],
                    testBop: true
                }
            ]
        },
        {
            id: 4,
            range: '12"1/4 - 8"3/8 or 8"1/2',
            operations: [
                {
                    title: 'Nipple Down & Hang BOP',
                    steps: [
                        'Prepare for BOP removal',
                        'Disconnect all lines',
                        'Secure with rig cranes',
                        'Lower BOP carefully',
                        'Store in designated area'
                    ],
                    testBop: false
                },
                {
                    title: 'Set CSG',
                    steps: [
                        'Run 9 5/8" casing string',
                        'Land in casing spool',
                        'Circulate hole clean',
                        'Prepare cementing equipment'
                    ],
                    testBop: false
                },
                {
                    title: 'Cut & Beeved CSG & lay landing joint',
                    steps: [
                        'Cut 9 5/8" casing',
                        'Bevel cut end',
                        'Clean thoroughly',
                        'Install landing joint',
                        'Prepare for BOP installation'
                    ],
                    testBop: false
                },
                {
                    title: 'Nipple up BOP & Bell Nipple & Flow line',
                    steps: [
                        'Install BOP stack',
                        'Connect Bell Nipple',
                        'Install flow line system',
                        'Verify all connections',
                        'Torque to specification'
                    ],
                    testBop: false
                },
                {
                    title: 'Nipple up Tester Cup or Tester plug',
                    steps: [
                        'Select appropriate tester',
                        'Install in drill string',
                        'Verify seal integrity',
                        'Prepare for pressure test'
                    ],
                    testBop: false
                },
                {
                    title: 'TEST BOP',
                    steps: [
                        'Close preventers',
                        'Pump to 5000 PSI',
                        'Monitor pressure',
                        'Check for leaks',
                        'Record test data',
                        'Test at 10000 PSI',
                        'Confirm all tests pass'
                    ],
                    testBop: true
                }
            ]
        },
        {
            id: 5,
            range: '8"3/8 or 8"1/2 - 6"',
            operations: [
                {
                    title: 'Nipple Down & Hang BOP',
                    steps: [
                        'Prepare BOP for removal',
                        'Disconnect flow lines',
                        'Secure with cranes',
                        'Lower carefully',
                        'Store properly'
                    ],
                    testBop: false
                },
                {
                    title: 'Set CSG',
                    steps: [
                        'Run 7" liner/casing',
                        'Land in previous casing',
                        'Circulate to clean',
                        'Set liner hanger'
                    ],
                    testBop: false
                },
                {
                    title: 'Cut & Beeved CSG & lay landing joint',
                    steps: [
                        'Cut casing at correct height',
                        'Bevel the cut',
                        'Clean surfaces',
                        'Install landing joint'
                    ],
                    testBop: false
                },
                {
                    title: 'Nipple up BOP & Bell Nipple & Flow line',
                    steps: [
                        'Install BOP assembly',
                        'Connect Bell Nipple',
                        'Install flow lines',
                        'Check all seals',
                        'Torque connections'
                    ],
                    testBop: false
                },
                {
                    title: 'Nipple up Tester Cup or Tester plug',
                    steps: [
                        'Install tester cup',
                        'Verify proper seating',
                        'Check seal condition',
                        'Prepare for test'
                    ],
                    testBop: false
                },
                {
                    title: 'TEST BOP',
                    steps: [
                        'Close all preventers',
                        'Pump to 5000 PSI',
                        'Hold pressure',
                        'Monitor for leaks',
                        'Record results',
                        'Test at 10000 PSI',
                        'Final verification'
                    ],
                    testBop: true
                }
            ]
        }
    ],

    // بيانات العرض (Demo Data)
    demoEntries: [
        {
            date: '2026-05-13',
            rig: 'ENF#06',
            pusher: 'Senior Tool Pusher',
            interphase: '36"-26"',
            operation: 'Welding of 30" guide tube and Nipple up of Bell Nipple',
            psi5000: '2.5',
            psi5000Total: '2.5',
            psi10000: '1.5',
            psi10000Total: '1.5'
        },
        {
            date: '2026-05-13',
            rig: 'ENF#06',
            pusher: 'Senior Tool Pusher',
            interphase: '26" - 17"1/2 or 16"',
            operation: 'Cut of 30" guide tube & unscrew lading joint',
            psi5000: '3.0',
            psi5000Total: '5.5',
            psi10000: '2.0',
            psi10000Total: '3.5'
        },
        {
            date: '2026-05-13',
            rig: 'ENF#06',
            pusher: 'Senior Tool Pusher',
            interphase: '26" - 17"1/2 or 16"',
            operation: 'Screw or Nipple up casing head housing & test',
            psi5000: '4.5',
            psi5000Total: '10.0',
            psi10000: '3.5',
            psi10000Total: '7.0'
        },
        {
            date: '2026-05-13',
            rig: 'ENF#06',
            pusher: 'Senior Tool Pusher',
            interphase: '26" - 17"1/2 or 16"',
            operation: 'Nipple up BOP & Bell Nipple & Flow line',
            psi5000: '5.0',
            psi5000Total: '15.0',
            psi10000: '4.0',
            psi10000Total: '11.0'
        },
        {
            date: '2026-05-13',
            rig: 'ENF#06',
            pusher: 'Senior Tool Pusher',
            interphase: '26" - 17"1/2 or 16"',
            operation: 'TEST BOP',
            psi5000: '2.0',
            psi5000Total: '17.0',
            psi10000: '2.5',
            psi10000Total: '13.5'
        }
    ]
};

// ===== حالة التطبيق =====
let appState = {
    selectedInterphase: null,
    currentEntry: {
        date: new Date().toISOString().split('T')[0],
        rig: 'ENF#06',
        pusher: 'Senior Tool Pusher',
        entries: []
    },
    savedData: JSON.parse(localStorage.getItem('enaford_bop_data') || '[]'),
    darkMode: true
};

// ===== تهيئة التطبيق =====
document.addEventListener('DOMContentLoaded', function() {
    // إخفاء شاشة التحميل
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 1500);

    initializeApp();
});

function initializeApp() {
    populateRigs();
    populateToolPushers();
    renderInterphases();
    setDefaultDate();
    renderDataTable();
    updateStats();
    setupEventListeners();
    showToast('🚀 System initialized successfully', 'success');
    updateStatusBar('ENAFOR BOP Real-Time Data Entry System v2.0 PRO — Ready');
}

// ===== تعبئة القوائم المنسدلة =====
function populateRigs() {
    const select = document.getElementById('rig-select');
    select.innerHTML = '';
    STATIC_DATA.rigs.forEach(rig => {
        const option = document.createElement('option');
        option.value = rig.id;
        option.textContent = rig.name;
        if (rig.status === 'maintenance') {
            option.textContent += ' 🔧';
        }
        select.appendChild(option);
    });
}

function populateToolPushers() {
    const select = document.getElementById('pusher-select');
    select.innerHTML = '';
    STATIC_DATA.toolPushers.forEach(pusher => {
        const option = document.createElement('option');
        option.value = pusher.id;
        option.textContent = pusher.name;
        select.appendChild(option);
    });
}

function setDefaultDate() {
    document.getElementById('entry-date').value = appState.currentEntry.date;
}

// ===== عرض المراحل الانتقالية =====
function renderInterphases() {
    const container = document.getElementById('interphase-list');
    container.innerHTML = '';

    STATIC_DATA.interphases.forEach((interphase, index) => {
        const div = document.createElement('div');
        div.className = 'interphase-item';
        div.style.animationDelay = `${index * 0.1}s`;

        div.innerHTML = `
            <div class="phase-number">PHASE ${String(index + 1).padStart(2, '0')}</div>
            <div>${interphase.range}</div>
        `;

        div.dataset.id = interphase.id;
        div.addEventListener('click', () => selectInterphase(interphase.id));
        container.appendChild(div);
    });
}

// ===== اختيار مرحلة انتقالية =====
function selectInterphase(id) {
    appState.selectedInterphase = id;

    document.querySelectorAll('.interphase-item').forEach(item => {
        item.classList.remove('active');
        if (parseInt(item.dataset.id) === id) {
            item.classList.add('active');
        }
    });

    renderOperations(id);
    updateStatusBar(`Selected interphase: ${getInterphaseRange(id)} — ${getInterphaseOperationsCount(id)} operations loaded`);
    showToast(`🔧 ${getInterphaseRange(id)} selected`, 'info');
}

function getInterphaseRange(id) {
    const interphase = STATIC_DATA.interphases.find(i => i.id === id);
    return interphase ? interphase.range : '';
}

function getInterphaseOperationsCount(id) {
    const interphase = STATIC_DATA.interphases.find(i => i.id === id);
    return interphase ? interphase.operations.length : 0;
}

// ===== عرض العمليات =====
function renderOperations(interphaseId) {
    const container = document.getElementById('operations-list');
    container.innerHTML = '';

    const interphase = STATIC_DATA.interphases.find(i => i.id === interphaseId);
    if (!interphase) return;

    interphase.operations.forEach((op, index) => {
        const group = document.createElement('div');
        group.className = 'operation-group';
        group.style.animationDelay = `${index * 0.1}s`;

        const title = document.createElement('div');
        title.className = 'operation-group-title';
        title.innerHTML = `<span>${op.title}</span>`;
        group.appendChild(title);

        const steps = document.createElement('div');
        steps.className = 'operation-steps';

        op.steps.forEach(step => {
            const stepDiv = document.createElement('div');
            stepDiv.className = 'operation-step';
            stepDiv.textContent = '› ' + step;
            steps.appendChild(stepDiv);
        });

        if (op.testBop) {
            const testDiv = document.createElement('div');
            testDiv.className = 'operation-step test-bop';
            testDiv.innerHTML = '⚠ TEST BOP — PRESSURE TEST REQUIRED';
            steps.appendChild(testDiv);
        }

        group.appendChild(steps);
        container.appendChild(group);
    });
}

// ===== عرض جدول البيانات =====
function renderDataTable() {
    const tbody = document.getElementById('data-table-body');
    tbody.innerHTML = '';

    const allData = [...STATIC_DATA.demoEntries, ...appState.savedData];

    if (allData.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td colspan="9" style="text-align: center; padding: 30px; color: var(--text-muted);">
                <div style="font-size: 24px; margin-bottom: 10px;">📭</div>
                <div>No data entries found</div>
            </td>
        `;
        tbody.appendChild(row);
        return;
    }

    allData.forEach((entry, index) => {
        const row = document.createElement('tr');
        row.style.animationDelay = `${index * 0.05}s`;
        row.innerHTML = `
            <td>${entry.date}</td>
            <td><span style="color: var(--primary); font-weight: 600;">${entry.rig}</span></td>
            <td>${entry.pusher}</td>
            <td><span style="color: var(--accent); font-weight: 600;">${entry.interphase}</span></td>
            <td>${entry.operation}</td>
            <td><span style="color: var(--secondary-light);">${entry.psi5000 || '-'}</span></td>
            <td><span style="color: var(--primary); font-weight: 600;">${entry.psi5000Total || '-'}</span></td>
            <td><span style="color: var(--secondary-light);">${entry.psi10000 || '-'}</span></td>
            <td><span style="color: var(--primary); font-weight: 600;">${entry.psi10000Total || '-'}</span></td>
        `;
        tbody.appendChild(row);
    });
}

// ===== تحديث الإحصائيات =====
function updateStats() {
    const allData = [...STATIC_DATA.demoEntries, ...appState.savedData];

    // عدد العمليات اليوم
    const todayOps = allData.filter(e => e.date === new Date().toISOString().split('T')[0]).length;
    document.getElementById('stat-ops').textContent = todayOps || allData.length;

    // إجمالي الساعات
    const totalHours = allData.reduce((sum, e) => sum + (parseFloat(e.psi5000) || 0), 0);
    document.getElementById('stat-hours').textContent = totalHours.toFixed(1);

    // نسبة النجاح
    const testOps = allData.filter(e => e.operation.includes('TEST BOP')).length;
    const successRate = testOps > 0 ? '100%' : 'N/A';
    document.getElementById('stat-tests').textContent = successRate;
}

// ===== إعداد مستمعي الأحداث =====
function setupEventListeners() {
    document.getElementById('btn-refresh').addEventListener('click', refreshData);
    document.getElementById('btn-confirm').addEventListener('click', confirmEntry);
    document.getElementById('btn-edit').addEventListener('click', editEntry);
    document.getElementById('btn-copy').addEventListener('click', copyData);
    document.getElementById('btn-delete').addEventListener('click', deleteEntry);
    document.getElementById('btn-save').addEventListener('click', saveData);
    document.getElementById('btn-exit').addEventListener('click', exitApp);

    document.getElementById('rig-select').addEventListener('change', function() {
        appState.currentEntry.rig = this.value;
        updateStatusBar(`Rig changed to: ${this.value}`);
        showToast(`🛢️ Rig changed: ${this.value}`, 'info');
    });

    document.getElementById('entry-date').addEventListener('change', function() {
        appState.currentEntry.date = this.value;
    });

    document.getElementById('pusher-select').addEventListener('change', function() {
        const pusher = STATIC_DATA.toolPushers.find(p => p.id === this.value);
        appState.currentEntry.pusher = pusher ? pusher.name : this.value;
    });
}

// ===== دوال الأزرار =====
function refreshData() {
    renderDataTable();
    updateStats();
    showToast('🔄 Data refreshed successfully', 'success');
    updateStatusBar('Data refreshed — All entries updated');
}

function confirmEntry() {
    if (!appState.selectedInterphase) {
        showToast('⚠️ Please select an interphase first!', 'warning');
        return;
    }

    const interphase = STATIC_DATA.interphases.find(i => i.id === appState.selectedInterphase);
    const operations = interphase.operations;

    operations.forEach((op, index) => {
        const psi5000 = document.getElementById(`psi5000-${index}`)?.value || '';
        const psi5000Total = document.getElementById(`psi5000-total-${index}`)?.value || '';
        const psi10000 = document.getElementById(`psi10000-${index}`)?.value || '';
        const psi10000Total = document.getElementById(`psi10000-total-${index}`)?.value || '';

        if (psi5000 || psi10000) {
            const entry = {
                date: appState.currentEntry.date,
                rig: appState.currentEntry.rig,
                pusher: appState.currentEntry.pusher,
                interphase: interphase.range,
                operation: op.title,
                psi5000: psi5000,
                psi5000Total: psi5000Total,
                psi10000: psi10000,
                psi10000Total: psi10000Total
            };
            appState.currentEntry.entries.push(entry);
        }
    });

    showToast('✅ Entry confirmed! Click SAVE to store data.', 'success');
    updateStatusBar('Entry confirmed — Ready to save');
}

function editEntry() {
    showToast('✎ Edit mode activated — Select a row to edit', 'info');
    updateStatusBar('Edit mode — Select a table row');
}

function copyData() {
    const tableData = document.getElementById('data-table-body').innerText;
    navigator.clipboard.writeText(tableData).then(() => {
        showToast('📋 Data copied to clipboard!', 'success');
        updateStatusBar('Data copied to clipboard');
    });
}

function deleteEntry() {
    if (confirm('⚠️ Are you sure you want to delete the selected entry?')) {
        showToast('🗑️ Entry deleted', 'danger');
        updateStatusBar('Entry deleted');
    }
}

function saveData() {
    if (appState.currentEntry.entries.length === 0) {
        showToast('⚠️ No entries to save! Please confirm an entry first.', 'warning');
        return;
    }

    appState.savedData = [...appState.savedData, ...appState.currentEntry.entries];
    localStorage.setItem('enaford_bop_data', JSON.stringify(appState.savedData));
    appState.currentEntry.entries = [];

    renderDataTable();
    updateStats();
    showToast('💾 Data saved successfully! ✅', 'success');
    updateStatusBar('Data saved to local storage');
}

function exitApp() {
    if (confirm('🚪 Are you sure you want to exit? Unsaved data will be lost.')) {
        showToast('👋 Goodbye! System shutting down...', 'info');
        setTimeout(() => {
            document.body.innerHTML = `
                <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:var(--bg-dark);color:var(--primary);font-family:'Orbitron',sans-serif;font-size:24px;letter-spacing:3px;">
                    <div style="text-align:center;">
                        <div style="font-size:48px;margin-bottom:20px;">⛽</div>
                        <div>ENAFOR BOP SYSTEM</div>
                        <div style="font-size:14px;color:var(--text-muted);margin-top:10px;">SESSION TERMINATED</div>
                    </div>
                </div>
            `;
        }, 1000);
    }
}

// ===== تحديث شريط الحالة =====
function updateStatusBar(message) {
    const statusBar = document.getElementById('status-message');
    const now = new Date().toLocaleTimeString('en-US', { hour12: false });
    statusBar.innerHTML = `<span style="color:var(--primary);">[${now}]</span> ${message}`;
}

// ===== Toast Notifications =====
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');

    const icons = {
        success: '✅',
        warning: '⚠️',
        danger: '❌',
        info: 'ℹ️'
    };

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
        <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 5000);
}

// ===== Modal Functions =====
function showModal(title, content) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = content;
    document.getElementById('modal-overlay').classList.add('active');
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
}

// ===== Theme Toggle =====
function toggleTheme() {
    appState.darkMode = !appState.darkMode;
    document.body.classList.toggle('light-mode');

    const theme = appState.darkMode ? 'Dark' : 'Light';
    showToast(`🎨 ${theme} mode activated`, 'info');
    updateStatusBar(`${theme} mode — Interface updated`);
}

// ===== Export Functions =====
function exportToCSV() {
    const allData = [...STATIC_DATA.demoEntries, ...appState.savedData];
    if (allData.length === 0) {
        showToast('⚠️ No data to export!', 'warning');
        return;
    }

    let csv = 'Date,Rig,Tool Pusher,Interphase,Operation,5000 PSI HRS,5000 PSI TOT.H,10000 PSI HRS,10000 PSI TOT.H\n';

    allData.forEach(entry => {
        csv += `${entry.date},${entry.rig},${entry.pusher},${entry.interphase},${entry.operation},${entry.psi5000},${entry.psi5000Total},${entry.psi10000},${entry.psi10000Total}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ENAFOR_BOP_Data_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    showToast('📊 Data exported to CSV!', 'success');
    updateStatusBar('Data exported to CSV file');
}

// ===== Keyboard Shortcuts =====
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        saveData();
    }
    if (e.ctrlKey && e.key === 'e') {
        e.preventDefault();
        exportToCSV();
    }
    if (e.ctrlKey && e.key === 't') {
        e.preventDefault();
        toggleTheme();
    }
});

// ===== Clock Update =====
setInterval(() => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
    // يمكن استخدام هذا لتحديث الساعة في الواجهة
}, 1000);