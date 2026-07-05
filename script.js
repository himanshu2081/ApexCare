// Nav links aur ApexCare logo link dono ko select karein
const allLinks = document.querySelectorAll('.nav-link, .sidebar-brand-link');

allLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Agar aap e.preventDefault() use kar rahe hain toh rehne dein
        
        const targetView = this.getAttribute('data-view');
        
        // Yahan aapka purana logic aayega jo screen badalta hai (e.g., showView(targetView))
        console.log("Opening: " + targetView); 

        // Active class ko fix karne ke liye (taki ApexCare par click karne par Dashboard select ho jaye)
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const dashboardBtn = document.querySelector('.nav-link[data-view="dashboard"]');
        if (dashboardBtn) {
            dashboardBtn.classList.add('active');
        }
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const DEFAULT_DOCTORS = [
        {
            id: 'DOC-01',
            name: 'Dr. Elena Rostova',
            specialty: 'General Medicine',
            days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            time: '09:00 AM - 05:00 PM',
            leave: false,
            photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150'
        },
        {
            id: 'DOC-02',
            name: 'Dr. Alex Rivera',
            specialty: 'Cardiology',
            days: ['Mon', 'Wed', 'Fri'],
            time: '09:00 AM - 01:00 PM',
            leave: false,
            photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150'
        },
        {
            id: 'DOC-03',
            name: 'Dr. Aisha Rahman',
            specialty: 'Pediatrics',
            days: ['Mon', 'Wed', 'Thu', 'Sat'],
            time: '09:00 AM - 02:00 PM',
            leave: false,
            photo: 'https://media.istockphoto.com/id/2187596982/photo/portrait-of-smiling-african-woman-nurse.jpg?s=612x612&w=0&k=20&c=OC0idN57sR1dpEOCIaBX9ger5rJk9tl5hK7HX-xM8nA='
        },
        {
            id: 'DOC-04',
            name: 'Dr. Marcus Vance',
            specialty: 'Orthopedics',
            days: ['Tue', 'Thu', 'Sat'],
            time: '10:00 AM - 04:00 PM',
            leave: false,
            photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=150'
        },
        {
            id: 'DOC-05',
            name: 'Dr. Chloe DuPont',
            specialty: 'Dermatology',
            days: ['Tue', 'Fri'],
            time: '01:00 PM - 05:00 PM',
            leave: false,
            photo: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=150'
        },
        {
            id: 'DOC-06',
            name: 'Dr. Julian Vance',
            specialty: 'Neurology',
            days: ['Mon', 'Wed', 'Fri'],
            time: '10:00 AM - 03:00 PM',
            leave: true,
            photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=150'
        }
    ];

    // Initial Patients Registry
    const DEFAULT_PATIENTS = [
        { id: 'PAT-1001', name: 'John Doe', age: 45, gender: 'Male', mobile: '9876543210' },
        { id: 'PAT-1002', name: 'Jane Smith', age: 30, gender: 'Female', mobile: '8765432109' },
        { id: 'PAT-1003', name: 'Bob Johnson', age: 62, gender: 'Male', mobile: '7654321098' },
        { id: 'PAT-1004', name: 'Alice Williams', age: 25, gender: 'Female', mobile: '6543210987' }
    ];

    // Initial Patient Visits / Diagnosis Timeline
    const DEFAULT_HISTORY = [
        {
            patientId: 'PAT-1001',
            date: '2026-06-25',
            time: '10:30 AM',
            doctor: 'Dr. Alex Rivera',
            diagnosis: 'Hypertension, mild arrhythmia detected.',
            medicines: 'Lisinopril 10mg (1-0-0), Omega-3 Fish Oil (0-0-1)',
            reports: 'ECG Report Attached'
        },
        {
            patientId: 'PAT-1002',
            date: '2026-06-28',
            time: '02:15 PM',
            doctor: 'Dr. Chloe DuPont',
            diagnosis: 'Contact dermatitis triggered by topical allergen.',
            medicines: 'Hydrocortisone cream 1% (Apply 2x daily), Cetirizine 10mg (0-0-1)',
            reports: 'Skin Allergy Panel'
        },
        {
            patientId: 'PAT-1003',
            date: '2026-07-01',
            time: '09:45 AM',
            doctor: 'Dr. Elena Rostova',
            diagnosis: 'Chronic knee joint fatigue, routine annual health exam.',
            medicines: 'Vitamin D3 2000IU (1-0-0), Glucosamine 500mg (1-0-1)',
            reports: 'Full Metabolic Panel Bloodwork'
        }
    ];

    // Initial Active Appointments Today
    const DEFAULT_APPOINTMENTS = [
        {
            id: 'APP-5001',
            patientId: 'PAT-1003',
            name: 'Bob Johnson',
            department: 'General Medicine',
            doctor: 'Dr. Elena Rostova',
            date: getTodayDateString(),
            timeSlot: '09:00 AM - 10:00 AM',
            hasToken: true
        },
        {
            id: 'APP-5002',
            patientId: 'PAT-1001',
            name: 'John Doe',
            department: 'Cardiology',
            doctor: 'Dr. Alex Rivera',
            date: getTodayDateString(),
            timeSlot: '11:00 AM - 12:00 PM',
            hasToken: true
        },
        {
            id: 'APP-5003',
            patientId: 'PAT-1004',
            name: 'Alice Williams',
            department: 'Pediatrics',
            doctor: 'Dr. Aisha Rahman',
            date: getTodayDateString(),
            timeSlot: '12:00 PM - 01:00 PM',
            hasToken: true
        },
        {
            id: 'APP-5004',
            patientId: 'PAT-1002',
            name: 'Jane Smith',
            department: 'Orthopedics',
            doctor: 'Dr. Marcus Vance',
            date: getTodayDateString(),
            timeSlot: '02:00 PM - 03:00 PM',
            hasToken: true
        }
    ];

    // Initial Queue Tokens
    const DEFAULT_TOKENS = [
        {
            tokenNo: 'GEN-001',
            patientId: 'PAT-1003',
            name: 'Bob Johnson',
            department: 'General Medicine',
            doctor: 'Dr. Elena Rostova',
            status: 'Completed',
            timestamp: '09:15 AM',
            uid: 'T-9812-GM'
        },
        {
            tokenNo: 'CAR-001',
            patientId: 'PAT-1001',
            name: 'John Doe',
            department: 'Cardiology',
            doctor: 'Dr. Alex Rivera',
            status: 'Serving',
            timestamp: '11:05 AM',
            uid: 'T-3450-CA'
        },
        {
            tokenNo: 'PED-001',
            patientId: 'PAT-1004',
            name: 'Alice Williams',
            department: 'Pediatrics',
            doctor: 'Dr. Aisha Rahman',
            status: 'Waiting',
            timestamp: '12:10 PM',
            uid: 'T-7634-PE'
        },
        {
            tokenNo: 'ORT-001',
            patientId: 'PAT-1002',
            name: 'Jane Smith',
            department: 'Orthopedics',
            doctor: 'Dr. Marcus Vance',
            status: 'Waiting',
            timestamp: '02:05 PM',
            uid: 'T-1289-OR'
        }
    ];

    // Activity Log
    const DEFAULT_ACTIVITIES = [
        { time: '09:00 AM', type: 'info', text: 'ApexCare outpatient registry desks initialized.' },
        { time: '09:15 AM', type: 'success', text: 'Token GEN-001 issued to patient Bob Johnson.' },
        { time: '10:00 AM', type: 'success', text: 'Consultation completed for Bob Johnson by Dr. Elena Rostova.' },
        { time: '11:05 AM', type: 'info', text: 'Token CAR-001 moved to SERVING for patient John Doe.' }
    ];

    // Load from LocalStorage or initialize with default databases
    let patients = JSON.parse(localStorage.getItem('apex_patients')) || DEFAULT_PATIENTS;
    let doctors = JSON.parse(localStorage.getItem('apex_doctors')) || DEFAULT_DOCTORS;
    let history = JSON.parse(localStorage.getItem('apex_history')) || DEFAULT_HISTORY;
    let appointments = JSON.parse(localStorage.getItem('apex_appointments')) || DEFAULT_APPOINTMENTS;
    let tokens = JSON.parse(localStorage.getItem('apex_tokens')) || DEFAULT_TOKENS;
    let activities = JSON.parse(localStorage.getItem('apex_activities')) || DEFAULT_ACTIVITIES;

    // Force patch Dr. Aisha Rahman photo if it points to the old or broken Unsplash path
    doctors.forEach(d => {
        if (d.name === 'Dr. Aisha Rahman') {
            d.photo = 'https://images.unsplash.com/photo-1651008011206-43a47942470f?auto=format&fit=crop&q=80&w=150';
        }
    });

    // Save state back to LocalStorage
    function saveState() {
        localStorage.setItem('apex_patients', JSON.stringify(patients));
        localStorage.setItem('apex_doctors', JSON.stringify(doctors));
        localStorage.setItem('apex_history', JSON.stringify(history));
        localStorage.setItem('apex_appointments', JSON.stringify(appointments));
        localStorage.setItem('apex_tokens', JSON.stringify(tokens));
        localStorage.setItem('apex_activities', JSON.stringify(activities));
        
        // Refresh Dashboard stats
        updateDashboardCounters();
        renderRecentActivities();
    }

    // Helper: Format date as YYYY-MM-DD
    function getTodayDateString() {
        const d = new Date();
        const month = '' + (d.getMonth() + 1);
        const day = '' + d.getDate();
        const year = d.getFullYear();
        return [year, month.padStart(2, '0'), day.padStart(2, '0')].join('-');
    }

    // Helper: Push an activity log
    function logActivity(text, type = 'info') {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        activities.unshift({ time, type, text });
        if (activities.length > 20) activities.pop(); // keep last 20
        saveState();
    }

    // Initialize ID counters
    let nextPatientIdNum = patients.length > 0 ? Math.max(...patients.map(p => parseInt(p.id.split('-')[1]))) + 1 : 1001;
    let nextAppIdNum = appointments.length > 0 ? Math.max(...appointments.map(a => parseInt(a.id.split('-')[1]))) + 1 : 5001;

    // Department prefix mapping for Tokens
    const DEPT_PREFIXES = {
        'General Medicine': 'GEN',
        'Cardiology': 'CAR',
        'Pediatrics': 'PED',
        'Orthopedics': 'ORT',
        'Dermatology': 'DER',
        'Neurology': 'NEU'
    };

    // ==========================================================================
    // 2. Navigation Controller & View Toggle
    // ==========================================================================

    const navLinks = document.querySelectorAll('.nav-link');
    const viewSections = document.querySelectorAll('.view-section');
    const pageTitleText = document.querySelector('.navbar h2'); // We can update dynamic title on top header
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    const loadingOverlay = document.getElementById('loading-overlay');

    // Sidebar View Navigation Click
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = link.getAttribute('data-view');
            switchView(targetView);

            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
        });
    });

    // View short-cuts (from dashboard buttons or global booking triggers)
    document.querySelectorAll('.nav-shortcut').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            switchView(target);
        });
    });

    document.getElementById('quick-book-btn').addEventListener('click', () => {
        switchView('booking');
    });

    // Toggle Mobile Sidebar
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Switch view with loading state animation
    function switchView(viewId) {
        // Show loading spinner briefly to simulate server update
        loadingOverlay.classList.add('active');

        setTimeout(() => {
            loadingOverlay.classList.remove('active');

            // Toggle active classes on links
            navLinks.forEach(lnk => {
                if (lnk.getAttribute('data-view') === viewId) {
                    lnk.classList.add('active');
                } else {
                    lnk.classList.remove('active');
                }
            });

            // Toggle active classes on views
            viewSections.forEach(section => {
                if (section.id === viewId) {
                    section.classList.add('active');
                } else {
                    section.classList.remove('active');
                }
            });

            // Trigger section-specific drawing routines
            if (viewId === 'dashboard') {
                updateDashboardCounters();
                renderRecentActivities();
            } else if (viewId === 'booking') {
                setupBookingView();
            } else if (viewId === 'token') {
                setupTokenView();
            } else if (viewId === 'queue') {
                setupQueueView();
            } else if (viewId === 'doctors') {
                renderDoctors();
            } else if (viewId === 'history') {
                setupHistoryView();
            } else if (viewId === 'developer') {
                setupDeveloperView();
            } else if (viewId === 'doc-console') {
                setupDocConsole();
            }

            // Scroll back to top
            window.scrollTo({ top: 0, behavior: 'smooth' });

        }, 400);
    }

    // Live clock update
    function updateClock() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const dateStr = now.toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' });
        
        document.getElementById('current-time').textContent = timeStr;
        document.getElementById('current-date').textContent = dateStr;
    }
    setInterval(updateClock, 1000);
    updateClock();

    // ==========================================================================
    // 3. Dynamic Modals & Toast Helper functions
    // ==========================================================================

    function showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('active');
    }

    function closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.remove('active');
    }

    // Modal Close Button hooks
    document.querySelectorAll('.modal-close, .modal-overlay, #btn-ticket-cancel, #btn-record-cancel').forEach(elem => {
        elem.addEventListener('click', (e) => {
            if (e.target === elem || elem.classList.contains('modal-close') || elem.id === 'btn-ticket-cancel' || elem.id === 'btn-record-cancel') {
                const activeModal = elem.closest('.modal-overlay');
                if (activeModal) activeModal.classList.remove('active');
            }
        });
    });

    // Elegant toast engine
    function showToast(title, message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let icon = 'fa-circle-check';
        if (type === 'warning') icon = 'fa-triangle-exclamation';
        if (type === 'danger') icon = 'fa-circle-exclamation';
        if (type === 'info') icon = 'fa-circle-info';

        toast.innerHTML = `
            <div class="toast-icon"><i class="fa-solid ${icon}"></i></div>
            <div class="toast-body">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
            <div class="toast-close">&times;</div>
        `;

        container.appendChild(toast);

        // Click to close
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(50px)';
            setTimeout(() => toast.remove(), 300);
        });

        // Auto remove
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.opacity = '0';
                toast.style.transform = 'translateX(50px)';
                setTimeout(() => toast.remove(), 300);
            }
        }, 4000);
    }

    // ==========================================================================
    // 4. Dashboard Operations
    // ==========================================================================

    function updateDashboardCounters() {
        // Total patient records
        document.getElementById('stat-total-patients').textContent = patients.length;
        
        // Today's appointments count
        const todayStr = getTodayDateString();
        const todayApps = appointments.filter(app => app.date === todayStr);
        document.getElementById('stat-today-appointments').textContent = todayApps.length;

        // Waiting Patients today
        const waitingTokens = tokens.filter(t => t.status === 'Waiting');
        document.getElementById('stat-waiting-patients').textContent = waitingTokens.length;

        // Available Doctors count (not on leave)
        const activeDocs = doctors.filter(d => !d.leave);
        document.getElementById('stat-available-doctors').textContent = activeDocs.length;

        // Queue Average Waiting Time: e.g. 10 mins per waiting patient
        const totalWait = waitingTokens.length * 10;
        document.getElementById('avg-wait-time-indicator').textContent = totalWait > 0 ? `${totalWait} Mins` : '0 Mins';
        
        // Wait progress indicator max 60 min full capacity
        const waitPercent = Math.min((totalWait / 60) * 100, 100);
        document.getElementById('wait-time-progress').style.width = `${waitPercent}%`;
    }

    function renderRecentActivities() {
        const list = document.getElementById('dashboard-activities');
        if (activities.length === 0) {
            list.innerHTML = '<div class="timeline-empty">No activity recorded today yet.</div>';
            return;
        }

        list.innerHTML = activities.map(act => {
            let dotClass = 'blue';
            if (act.type === 'success') dotClass = 'green';
            if (act.type === 'warning' || act.type === 'danger') dotClass = 'orange';

            return `
                <div class="activity-item">
                    <div class="activity-dot ${dotClass}"></div>
                    <div class="activity-content">
                        <span class="activity-time">${act.time}</span>
                        <div class="activity-text">${act.text}</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Clear activities
    document.getElementById('clear-activity-log').addEventListener('click', () => {
        activities = [];
        saveState();
        showToast('System Log', 'Activity history cleared.', 'info');
    });

    // ==========================================================================
    // 5. ATM Kiosk Appointment Booking View Logic
    // ==========================================================================

    // Kiosk state variables
    let kioskState = {
        screen: 'WELCOME',
        isExisting: false,
        isEditingMode: false, // true if editing details before confirm
        isManagingMode: false, // true if modifying an already created booking
        managingAppId: null,   // active app ID when modifying booking
        patientData: {
            id: '',
            name: '',
            mobile: '',
            age: '',
            gender: ''
        },
        bookingData: {
            department: '',
            doctor: '',
            date: getTodayDateString(),
            timeSlot: ''
        }
    };

    // Kiosk DOM elements
    const kioskStepLabel = document.getElementById('kiosk-step-label');
    const kioskScreenClock = document.getElementById('kiosk-screen-clock');
    
    // Keypad controls
    const kioskSearchInput = document.getElementById('kiosk-search-input');
    const kioskSearchResultsList = document.getElementById('kiosk-search-results-list');
    
    // Date picker initial setup
    const kioskDateInput = document.getElementById('kiosk-booking-date');
    kioskDateInput.min = getTodayDateString();
    kioskDateInput.value = getTodayDateString();
    kioskDateInput.addEventListener('change', () => {
        kioskState.bookingData.date = kioskDateInput.value;
    });

    // Update time on kiosk header bar
    function updateKioskClock() {
        if (kioskScreenClock) {
            kioskScreenClock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
    }
    setInterval(updateKioskClock, 5000);
    updateKioskClock();

    // Core Screen Switcher
    window.setKioskScreen = function(screenName) {
        kioskState.screen = screenName;
        kioskStepLabel.textContent = screenName.replace('_', ' ');

        // Toggle active panels
        const panels = document.querySelectorAll('.kiosk-panel');
        panels.forEach(p => p.classList.remove('active'));

        const targetPanel = document.getElementById(`kiosk-panel-${screenName.toLowerCase().replace('_', '-')}`);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }

        // Draw screen content
        if (screenName === 'WELCOME') {
            resetKioskState();
        } else if (screenName === 'DEPT_SELECT') {
            renderKioskDepartments();
        } else if (screenName === 'DOC_SELECT') {
            renderKioskDoctorsAndSlots();
        } else if (screenName === 'CONFIRM') {
            renderKioskConfirmReceipt();
        } else if (screenName === 'QUEUE_VIEW') {
            renderKioskQueueTable();
        } else if (screenName === 'MANAGE') {
            renderKioskManageList();
        }
    };

    function resetKioskState() {
        kioskState = {
            screen: 'WELCOME',
            isExisting: false,
            isEditingMode: false,
            isManagingMode: false,
            managingAppId: null,
            patientData: { id: '', name: '', mobile: '', age: '', gender: '' },
            bookingData: { department: '', doctor: '', date: getTodayDateString(), timeSlot: '' }
        };
        kioskSearchInput.value = '';
        kioskSearchResultsList.innerHTML = '';
        document.getElementById('kiosk-patient-details-form').reset();
        
        // Remove error states
        document.querySelectorAll('#kiosk-patient-details-form .form-control').forEach(ctrl => {
            ctrl.classList.remove('is-invalid');
        });

        // Retract physical receipt paper
        document.getElementById('kiosk-paper-receipt').classList.remove('dispensed');
    }

    // Set initial view parameters
    function setupBookingView() {
        setKioskScreen('WELCOME');
    }

    // Welcome Screen Buttons click handlers
    document.getElementById('kiosk-btn-new-reg').addEventListener('click', () => {
        kioskState.isExisting = false;
        kioskState.patientData.id = `PAT-${nextPatientIdNum}`;
        document.getElementById('kiosk-reg-id').value = kioskState.patientData.id;
        
        // Unlock details fields
        toggleKioskFormReadOnly(false);
        document.getElementById('kiosk-form-label').textContent = 'Patient Demographics (New Registration)';
        setKioskScreen('PATIENT_FORM');
    });

    document.getElementById('kiosk-btn-exist-login').addEventListener('click', () => {
        kioskState.isExisting = true;
        setKioskScreen('SEARCH');
    });

    document.getElementById('kiosk-btn-manage-booking').addEventListener('click', () => {
        setKioskScreen('MANAGE');
    });

    document.getElementById('kiosk-btn-queue-status').addEventListener('click', () => {
        setKioskScreen('QUEUE_VIEW');
    });

    function toggleKioskFormReadOnly(readOnly) {
        document.getElementById('kiosk-reg-name').readOnly = readOnly;
        document.getElementById('kiosk-reg-mobile').readOnly = readOnly;
        document.getElementById('kiosk-reg-age').readOnly = readOnly;
        document.getElementById('kiosk-reg-gender').disabled = readOnly;
    }

    // Interactive numerical keypad mapping (for Existing Lookup)
    document.querySelectorAll('.keypad-btn:not(#kiosk-keypad-clear):not(#kiosk-keypad-backspace)').forEach(btn => {
        btn.addEventListener('click', () => {
            kioskSearchInput.value += btn.textContent.trim();
        });
    });

    document.getElementById('kiosk-keypad-clear').addEventListener('click', () => {
        kioskSearchInput.value = '';
        kioskSearchResultsList.innerHTML = '';
    });

    document.getElementById('kiosk-keypad-backspace').addEventListener('click', () => {
        kioskSearchInput.value = kioskSearchInput.value.slice(0, -1);
    });

    // Patient lookup in kiosk mode
    function performKioskPatientSearch() {
        const query = kioskSearchInput.value.trim().toLowerCase();
        if (!query) {
            showToast('Kiosk Desk', 'Please enter your Patient ID or Mobile Number.', 'warning');
            return;
        }

        const filtered = patients.filter(p => 
            p.id.toLowerCase().includes(query) || 
            p.name.toLowerCase().includes(query) || 
            p.mobile.includes(query)
        );

        kioskSearchResultsList.innerHTML = '';

        if (filtered.length === 0) {
            kioskSearchResultsList.innerHTML = '<div class="search-results-item">No patient file found. Please register as New Patient.</div>';
            return;
        }

        filtered.forEach(p => {
            const div = document.createElement('div');
            div.className = 'search-results-item';
            div.innerHTML = `
                <span><strong>${p.name}</strong> (${p.id})</span>
                <span class="search-result-phone">${p.mobile}</span>
            `;
            div.addEventListener('click', () => {
                selectPatientForKiosk(p);
            });
            kioskSearchResultsList.appendChild(div);
        });
    }

    document.getElementById('kiosk-btn-search-trigger').addEventListener('click', performKioskPatientSearch);
    kioskSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            performKioskPatientSearch();
        }
    });

    // Cancel search
    document.getElementById('kiosk-search-cancel-btn').addEventListener('click', () => {
        setKioskScreen('WELCOME');
    });

    function selectPatientForKiosk(p) {
        kioskState.patientData = {
            id: p.id,
            name: p.name,
            mobile: p.mobile,
            age: p.age,
            gender: p.gender
        };

        // Populate fields
        document.getElementById('kiosk-reg-id').value = p.id;
        document.getElementById('kiosk-reg-name').value = p.name;
        document.getElementById('kiosk-reg-mobile').value = p.mobile;
        document.getElementById('kiosk-reg-age').value = p.age;
        document.getElementById('kiosk-reg-gender').value = p.gender;

        // Lock form readonly
        toggleKioskFormReadOnly(true);
        document.getElementById('kiosk-form-label').textContent = 'Patient Demographics (EMR Loaded)';
        
        kioskSearchResultsList.innerHTML = '';
        showToast('Authorized', `Patient records verified.`, 'success');
        setKioskScreen('PATIENT_FORM');
    }

    // Demographics form validation and Next Step button
    document.getElementById('kiosk-btn-form-next').addEventListener('click', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('kiosk-reg-name');
        const mobileInput = document.getElementById('kiosk-reg-mobile');
        const ageInput = document.getElementById('kiosk-reg-age');
        const genderSelect = document.getElementById('kiosk-reg-gender');

        // Reset invalid styles
        nameInput.classList.remove('is-invalid');
        mobileInput.classList.remove('is-invalid');
        ageInput.classList.remove('is-invalid');
        genderSelect.classList.remove('is-invalid');

        let isValid = true;
        if (nameInput.value.trim().length < 3) {
            nameInput.classList.add('is-invalid');
            isValid = false;
        }

        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(mobileInput.value.trim())) {
            mobileInput.classList.add('is-invalid');
            isValid = false;
        }

        const ageVal = parseInt(ageInput.value);
        if (isNaN(ageVal) || ageVal < 1 || ageVal > 120) {
            ageInput.classList.add('is-invalid');
            isValid = false;
        }

        if (!genderSelect.value) {
            genderSelect.classList.add('is-invalid');
            isValid = false;
        }

        if (!isValid) {
            showToast('Form Verification', 'Please fill in patient details correctly.', 'warning');
            return;
        }

        // Save inputs to state
        kioskState.patientData.name = nameInput.value.trim();
        kioskState.patientData.mobile = mobileInput.value.trim();
        kioskState.patientData.age = ageVal;
        kioskState.patientData.gender = genderSelect.value;
        kioskState.bookingData.triage = document.getElementById('kiosk-triage-emergency').checked ? 'Critical' : 'Normal';
        
        // Route to department selection
        setKioskScreen('DEPT_SELECT');
    });

    document.getElementById('kiosk-btn-form-cancel').addEventListener('click', (e) => {
        e.preventDefault();
        setKioskScreen('WELCOME');
    });

    // Render department grid tiles
    function renderKioskDepartments() {
        const grid = document.getElementById('kiosk-dept-buttons');
        grid.innerHTML = '';

        Object.keys(DEPT_PREFIXES).forEach(deptName => {
            const btn = document.createElement('button');
            btn.className = `kiosk-grid-btn ${kioskState.bookingData.department === deptName ? 'active' : ''}`;
            
            let icon = 'fa-stethoscope';
            if (deptName === 'Cardiology') icon = 'fa-heart-pulse';
            if (deptName === 'Pediatrics') icon = 'fa-baby';
            if (deptName === 'Orthopedics') icon = 'fa-bone';
            if (deptName === 'Dermatology') icon = 'fa-hand-dots';
            if (deptName === 'Neurology') icon = 'fa-brain';

            btn.innerHTML = `
                <div style="font-size: 1.3rem; margin-bottom: 6px;"><i class="fa-solid ${icon}"></i></div>
                <div>${deptName}</div>
            `;

            btn.addEventListener('click', () => {
                kioskState.bookingData.department = deptName;
                
                // Clear selected doctor/slots if changing dept
                kioskState.bookingData.doctor = '';
                kioskState.bookingData.timeSlot = '';
                
                setKioskScreen('DOC_SELECT');
            });
            grid.appendChild(btn);
        });
    }

    document.getElementById('kiosk-btn-dept-back').addEventListener('click', () => {
        setKioskScreen('PATIENT_FORM');
    });

    // Render Doctor & Slot Grid lists
    function renderKioskDoctorsAndSlots() {
        const dept = kioskState.bookingData.department;
        const listDocs = doctors.filter(d => d.specialty === dept && !d.leave);
        
        const docListContainer = document.getElementById('kiosk-doc-list');
        const slotListContainer = document.getElementById('kiosk-slot-list');

        docListContainer.innerHTML = '';
        slotListContainer.innerHTML = '';

        if (listDocs.length === 0) {
            docListContainer.innerHTML = '<div class="empty-list-msg">No doctors available today.</div>';
            return;
        }

        // Draw Doctors list
        listDocs.forEach(d => {
            const row = document.createElement('div');
            row.className = `kiosk-item-row ${kioskState.bookingData.doctor === d.name ? 'active' : ''}`;
            row.innerHTML = `
                <img src="${d.photo}" class="kiosk-item-avatar" alt="doc">
                <span class="kiosk-item-name">${d.name}</span>
            `;
            row.addEventListener('click', () => {
                docListContainer.querySelectorAll('.kiosk-item-row').forEach(r => r.classList.remove('active'));
                row.classList.add('active');
                kioskState.bookingData.doctor = d.name;
                
                // Update shifts
                renderSlotsList();
            });
            docListContainer.appendChild(row);
        });

        // Sub routine to draw slots
        const timeSlots = [
            '09:00 AM - 10:00 AM',
            '10:00 AM - 11:00 AM',
            '11:00 AM - 12:00 PM',
            '12:00 PM - 01:00 PM',
            '02:00 PM - 03:00 PM',
            '03:00 PM - 04:00 PM',
            '04:00 PM - 05:00 PM'
        ];

        function renderSlotsList() {
            slotListContainer.innerHTML = '';
            timeSlots.forEach(s => {
                const btn = document.createElement('button');
                btn.className = `kiosk-slot-btn ${kioskState.bookingData.timeSlot === s ? 'active' : ''}`;
                btn.textContent = s;
                btn.addEventListener('click', () => {
                    slotListContainer.querySelectorAll('.kiosk-slot-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    kioskState.bookingData.timeSlot = s;
                });
                slotListContainer.appendChild(btn);
            });
        }

        // Draw slots immediately if doctor was pre-selected
        if (kioskState.bookingData.doctor) {
            renderSlotsList();
        } else {
            slotListContainer.innerHTML = '<div class="empty-list-msg">Please select doctor first.</div>';
        }
    }

    document.getElementById('kiosk-btn-doc-back').addEventListener('click', () => {
        setKioskScreen('DEPT_SELECT');
    });

    document.getElementById('kiosk-btn-doc-next').addEventListener('click', () => {
        if (!kioskState.bookingData.doctor || !kioskState.bookingData.timeSlot) {
            showToast('Kiosk Selection', 'Please select a Doctor and Time Slot to proceed.', 'warning');
            return;
        }
        setKioskScreen('CONFIRM');
    });

    // Receipt transaction confirmation preview
    function renderKioskConfirmReceipt() {
        document.getElementById('kiosk-conf-name').textContent = kioskState.patientData.name;
        document.getElementById('kiosk-conf-id').textContent = kioskState.patientData.id;
        document.getElementById('kiosk-conf-demographics').textContent = `${kioskState.patientData.age} Yrs / ${kioskState.patientData.gender}`;
        document.getElementById('kiosk-conf-mobile').textContent = kioskState.patientData.mobile;
        document.getElementById('kiosk-conf-dept').textContent = kioskState.bookingData.department;
        document.getElementById('kiosk-conf-doctor').textContent = kioskState.bookingData.doctor;
        document.getElementById('kiosk-conf-datetime').textContent = `${kioskState.bookingData.date} | ${kioskState.bookingData.timeSlot}`;
        
        const triageBanner = document.getElementById('kiosk-confirm-triage-banner');
        if (kioskState.bookingData.triage === 'Critical') {
            triageBanner.classList.remove('hidden');
        } else {
            triageBanner.classList.add('hidden');
        }
    }

    // Cancel Transaction button
    document.getElementById('kiosk-btn-confirm-cancel').addEventListener('click', () => {
        setKioskScreen('WELCOME');
        showToast('Kiosk Cancelled', 'Appointment transaction aborted.', 'warning');
    });

    // ATM EDIT button: go back to input screen to modify details!
    document.getElementById('kiosk-btn-confirm-edit').addEventListener('click', () => {
        kioskState.isEditingMode = true;
        
        // Return to demographics screen with inputs pre-filled
        setKioskScreen('PATIENT_FORM');
        showToast('Kiosk Edit', 'Modify patient information details now.', 'info');
    });

    // Submit booking & Print slip animation
    document.getElementById('kiosk-btn-confirm-submit').addEventListener('click', () => {
        // Step 1: Show processing spinner
        setKioskScreen('PROCESSING');

        setTimeout(() => {
            // Save state database
            let patientId = kioskState.patientData.id;
            
            // Check if patient needs registry saving
            const existPat = patients.find(p => p.id === patientId);
            if (!existPat) {
                patients.push({
                    id: patientId,
                    name: kioskState.patientData.name,
                    age: kioskState.patientData.age,
                    gender: kioskState.patientData.gender,
                    mobile: kioskState.patientData.mobile
                });
                nextPatientIdNum++;
            }

            let tokenNo = '';
            
            if (kioskState.isManagingMode && kioskState.managingAppId) {
                // Modify existing booking
                const app = appointments.find(a => a.id === kioskState.managingAppId);
                if (app) {
                    app.department = kioskState.bookingData.department;
                    app.doctor = kioskState.bookingData.doctor;
                    app.date = kioskState.bookingData.date;
                    app.timeSlot = kioskState.bookingData.timeSlot;

                    logActivity(`Kiosk modified booking ${app.id} for ${kioskState.patientData.name}.`, 'info');
                    showToast('Booking Modified', 'Appointment details updated.', 'success');
                }
            } else {
                // Create new booking
                const appId = `APP-${nextAppIdNum}`;
                const newApp = {
                    id: appId,
                    patientId: patientId,
                    name: kioskState.patientData.name,
                    department: kioskState.bookingData.department,
                    doctor: kioskState.bookingData.doctor,
                    date: kioskState.bookingData.date,
                    timeSlot: kioskState.bookingData.timeSlot,
                    hasToken: false
                };
                appointments.push(newApp);
                nextAppIdNum++;

                logActivity(`Kiosk booked appointment ${appId} for ${kioskState.patientData.name}.`, 'info');
                
                // Issue Token automatically if booking is for today
                if (kioskState.bookingData.date === getTodayDateString()) {
                    const deptPrefix = DEPT_PREFIXES[newApp.department] || 'GEN';
                    const deptTokens = tokens.filter(t => t.tokenNo.startsWith(deptPrefix));
                    let num = 1;
                    if (deptTokens.length > 0) {
                        const nums = deptTokens.map(t => parseInt(t.tokenNo.split('-')[1]));
                        num = Math.max(...nums) + 1;
                    }

                    tokenNo = `${deptPrefix}-${String(num).padStart(3, '0')}`;
                    const uid = `T-${Math.floor(1000 + Math.random() * 9000)}-${deptPrefix}`;
                    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                    const newToken = {
                        tokenNo: tokenNo,
                        patientId: patientId,
                        name: kioskState.patientData.name,
                        department: newApp.department,
                        doctor: newApp.doctor,
                        status: 'Waiting',
                        timestamp: timestamp,
                        uid: uid,
                        triage: kioskState.bookingData.triage || 'Normal'
                    };

                    // Insert Critical tokens at the front of the department's waiting queue
                    if (newToken.triage === 'Critical') {
                        const firstWaitingIdx = tokens.findIndex(t => t.department === newApp.department && t.status === 'Waiting');
                        if (firstWaitingIdx !== -1) {
                            tokens.splice(firstWaitingIdx, 0, newToken);
                        } else {
                            tokens.push(newToken);
                        }
                    } else {
                        tokens.push(newToken);
                    }
                    newApp.hasToken = true;
                    logActivity(`Token ${tokenNo} generated for ${newApp.name} (${newToken.triage} priority).`, 'success');
                }
            }

            saveState();

            // Set printed token layout numbers
            const activeTokenVal = tokenNo || 'GEN-002'; // default mock if not today
            document.getElementById('kiosk-printed-token').textContent = activeTokenVal;
            document.getElementById('kiosk-paper-token-val').textContent = activeTokenVal;

            // WhatsApp Alerts Delivery Simulation
            const whatsappAlertChecked = document.getElementById('kiosk-whatsapp-alerts').checked;
            if (whatsappAlertChecked) {
                const mobNum = kioskState.patientData.mobile || 'Patient Phone';
                setTimeout(() => {
                    showToast('WhatsApp Alert', `Token slip ${activeTokenVal} sent successfully to WhatsApp +91 ${mobNum}.`, 'success');
                    logActivity(`WhatsApp token slip delivery sent to +91 ${mobNum} (Token: ${activeTokenVal}).`, 'info');
                }, 2800);
            }

            // Step 2: Show printing screen and trigger hardware receipt printer paper slip slide animation!
            setKioskScreen('PRINTING');
            
            // Audio sound effect cue (optional mock, lets display class)
            const dispenser = document.getElementById('kiosk-paper-receipt');
            if (dispenser) {
                dispenser.classList.add('dispensed');
            }

        }, 1500); // 1.5s processing spinner
    });

    document.getElementById('kiosk-btn-printing-finish').addEventListener('click', () => {
        setKioskScreen('WELCOME');
        showToast('Kiosk Transaction', 'Session ended. Thank you!', 'success');
    });

    // Kiosk live queue status board query
    function renderKioskQueueTable() {
        const tbody = document.getElementById('kiosk-queue-body');
        tbody.innerHTML = '';

        Object.entries(DEPT_PREFIXES).forEach(([deptName, prefix]) => {
            const deptTokens = tokens.filter(t => t.department === deptName && t.status !== 'Cancelled');
            const serving = deptTokens.find(t => t.status === 'Serving');
            const waitingCount = deptTokens.filter(t => t.status === 'Waiting').length;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${deptName}</strong></td>
                <td class="text-primary text-semibold">${serving ? serving.tokenNo : '--'}</td>
                <td class="text-semibold">${waitingCount} Waiting</td>
            `;
            tbody.appendChild(tr);
        });
    }

    document.getElementById('kiosk-queue-back-btn').addEventListener('click', () => {
        setKioskScreen('WELCOME');
    });

    // Kiosk Manage Appointments List View
    function renderKioskManageList() {
        const list = document.getElementById('kiosk-manage-list');
        list.innerHTML = '';

        // Filter active upcoming appointments
        const activeApps = appointments.filter(a => new Date(a.date) >= new Date(getTodayDateString()));

        if (activeApps.length === 0) {
            list.innerHTML = '<div class="empty-list-msg">No active appointments found on system roster.</div>';
            return;
        }

        activeApps.forEach(app => {
            const div = document.createElement('div');
            div.className = 'kiosk-item-row';
            div.style.justifyContent = 'space-between';
            div.style.cursor = 'default';
            div.innerHTML = `
                <div style="display: flex; flex-direction: column; gap: 2px;">
                    <span class="kiosk-item-name" style="font-size: 0.8rem; color: #FFFFFF;">${app.name} (${app.id})</span>
                    <span style="font-size: 0.65rem; color: var(--text-muted);">${app.department} | ${app.doctor}</span>
                    <span style="font-size: 0.65rem; color: var(--success); font-weight: 500;">${app.date} @ ${app.timeSlot}</span>
                </div>
                <div class="btn-group" style="gap: 5px;">
                    <button class="btn btn-outline btn-sm action-kiosk-edit" style="padding: 4px 8px; font-size: 0.7rem;"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn btn-outline btn-sm action-kiosk-cancel text-danger" style="padding: 4px 8px; font-size: 0.7rem;"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;

            // Edit handler
            div.querySelector('.action-kiosk-edit').addEventListener('click', () => {
                kioskState.isManagingMode = true;
                kioskState.managingAppId = app.id;
                
                // Fetch patient demographics
                const p = patients.find(pat => pat.id === app.patientId);
                if (p) {
                    kioskState.patientData = {
                        id: p.id,
                        name: p.name,
                        mobile: p.mobile,
                        age: p.age,
                        gender: p.gender
                    };

                    // Populate fields
                    document.getElementById('kiosk-reg-id').value = p.id;
                    document.getElementById('kiosk-reg-name').value = p.name;
                    document.getElementById('kiosk-reg-mobile').value = p.mobile;
                    document.getElementById('kiosk-reg-age').value = p.age;
                    document.getElementById('kiosk-reg-gender').value = p.gender;

                    // Load booking details
                    kioskState.bookingData = {
                        department: app.department,
                        doctor: app.doctor,
                        date: app.date,
                        timeSlot: app.timeSlot
                    };
                    kioskDateInput.value = app.date;

                    toggleKioskFormReadOnly(true);
                    document.getElementById('kiosk-form-label').textContent = 'Modify Booking (Patient ID Locked)';
                    setKioskScreen('PATIENT_FORM');
                    showToast('Kiosk Manage', 'Editing appointment schedules.', 'info');
                }
            });

            // Cancel handler
            div.querySelector('.action-kiosk-cancel').addEventListener('click', () => {
                cancelBookingFromKiosk(app.id);
            });

            list.appendChild(div);
        });
    }

    document.getElementById('kiosk-manage-back-btn').addEventListener('click', () => {
        setKioskScreen('WELCOME');
    });

    function cancelBookingFromKiosk(appId) {
        const app = appointments.find(a => a.id === appId);
        if (app) {
            // Remove appointment
            appointments = appointments.filter(a => a.id !== appId);
            
            // Cancel associated token if any
            const token = tokens.find(t => t.patientId === app.patientId && t.department === app.department && t.status === 'Waiting');
            if (token) {
                token.status = 'Cancelled';
                logActivity(`Token ${token.tokenNo} cancelled via Kiosk panel.`, 'warning');
            }

            logActivity(`Booking ${appId} for ${app.name} cancelled via Kiosk.`, 'warning');
            showToast('Booking Cancelled', `Appointment ${appId} successfully removed.`, 'info');
            saveState();
            renderKioskManageList();
        }
    }



    // ==========================================================================
    // 6. Token Management operations
    // ==========================================================================

    const tokenSelectApp = document.getElementById('token-select-appointment');
    const tokenTableBody = document.getElementById('token-table-body');
    const tokenSearchInput = document.getElementById('token-list-search');

    function setupTokenView() {
        populateAppointmentsDropdown();
        renderTokenStatusBoard();
        renderTokensTable();
    }

    // Populate active appointments dropdown that do not have tokens yet
    function populateAppointmentsDropdown() {
        tokenSelectApp.innerHTML = '<option value="" disabled selected>Choose Appointment...</option>';
        
        // Filter appointments for today that haven't been given a token
        const todayStr = getTodayDateString();
        const untokened = appointments.filter(app => app.date === todayStr && !app.hasToken);

        if (untokened.length === 0) {
            const opt = document.createElement('option');
            opt.disabled = true;
            opt.textContent = 'No remaining bookings for today.';
            tokenSelectApp.appendChild(opt);
        } else {
            untokened.forEach(app => {
                const opt = document.createElement('option');
                opt.value = app.id;
                opt.textContent = `${app.name} (${app.id}) - ${app.department} @ ${app.timeSlot}`;
                tokenSelectApp.appendChild(opt);
            });
        }
    }

    // Issue token via Desk View button click
    document.getElementById('btn-generate-token').addEventListener('click', () => {
        const appId = tokenSelectApp.value;
        if (!appId) {
            showToast('Desk Action', 'Please select a patient appointment first.', 'warning');
            return;
        }

        const app = appointments.find(a => a.id === appId);
        if (app) {
            issueTokenForAppointment(app);
            saveState();
            setupTokenView();
        }
    });

    // Populate token board counts
    function renderTokenStatusBoard() {
        Object.entries(DEPT_PREFIXES).forEach(([deptName, prefix]) => {
            const deptTokens = tokens.filter(t => t.department === deptName && t.status !== 'Cancelled');
            const servingToken = deptTokens.find(t => t.status === 'Serving');
            const waitingCount = deptTokens.filter(t => t.status === 'Waiting').length;

            const valCell = document.getElementById(`dept-val-${prefix}`);
            const countCell = document.getElementById(`dept-active-${prefix}`);

            if (valCell) valCell.textContent = servingToken ? servingToken.tokenNo : '--';
            if (countCell) countCell.textContent = waitingCount;
        });
    }

    // Render tokens list table
    function renderTokensTable() {
        const searchVal = tokenSearchInput.value.toLowerCase().trim();
        let list = tokens;

        if (searchVal) {
            list = tokens.filter(t => 
                t.name.toLowerCase().includes(searchVal) || 
                t.tokenNo.toLowerCase().includes(searchVal) ||
                t.patientId.toLowerCase().includes(searchVal)
            );
        }

        tokenTableBody.innerHTML = '';

        if (list.length === 0) {
            tokenTableBody.innerHTML = `<tr><td colspan="8" class="text-center">No matching tokens found today.</td></tr>`;
            return;
        }

        list.forEach(t => {
            let badgeClass = 'status-waiting';
            if (t.status === 'Serving') badgeClass = 'status-serving';
            if (t.status === 'Completed') badgeClass = 'status-completed';
            if (t.status === 'Cancelled') badgeClass = 'status-cancelled';

            // Calculate estimated waiting: find its index among WAITING tokens in that department
            let estWait = '---';
            if (t.status === 'Waiting') {
                const deptWaiting = tokens.filter(x => x.department === t.department && x.status === 'Waiting');
                const idx = deptWaiting.findIndex(x => x.tokenNo === t.tokenNo);
                estWait = `~${(idx + 1) * 10} mins`;
            } else if (t.status === 'Serving') {
                estWait = 'Active';
            } else if (t.status === 'Completed') {
                estWait = 'Finished';
            }

            const triageLabel = t.triage === 'Critical' 
                ? ` <span class="badge" style="background-color: #FEF2F2; color: #B91C1C; font-size: 0.65rem; border: 1px solid #FCA5A5; padding: 1px 5px;"><i class="fa-solid fa-triangle-exclamation"></i> Critical</span>` 
                : '';
 
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="text-semibold text-primary">${t.tokenNo}</td>
                <td>${t.patientId}</td>
                <td>${t.name}${triageLabel}</td>
                <td>${t.department}</td>
                <td>${t.doctor}</td>
                <td><span class="badge-status ${badgeClass}">${t.status}</span></td>
                <td>${estWait}</td>
                <td>
                    <button class="btn btn-outline btn-sm action-print" data-token="${t.tokenNo}" title="Print Token Slip">
                        <i class="fa-solid fa-print"></i>
                    </button>
                    ${t.status === 'Waiting' ? `
                    <button class="btn btn-outline btn-sm action-cancel text-danger" data-token="${t.tokenNo}" title="Cancel Token">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>` : ''}
                </td>
            `;

            // Print slip click
            tr.querySelector('.action-print').addEventListener('click', () => {
                showPrintTokenModal(t);
            });

            // Cancel click
            const cancelBtn = tr.querySelector('.action-cancel');
            if (cancelBtn) {
                cancelBtn.addEventListener('click', () => {
                    cancelToken(t.tokenNo);
                });
            }

            tokenTableBody.appendChild(tr);
        });
    }

    tokenSearchInput.addEventListener('input', renderTokensTable);

    function cancelToken(tokenNo) {
        const token = tokens.find(t => t.tokenNo === tokenNo);
        if (token) {
            token.status = 'Cancelled';
            logActivity(`Token ${tokenNo} for ${token.name} has been cancelled.`, 'warning');
            showToast('Token Cancelled', `Token ${tokenNo} successfully cancelled.`, 'info');
            saveState();
            setupTokenView();
        }
    }

    // Modal slip details
    function showPrintTokenModal(t) {
        document.getElementById('ticket-time').textContent = `${t.timestamp} | ${getTodayDateString()}`;
        document.getElementById('ticket-token-val').textContent = t.tokenNo;
        document.getElementById('ticket-patient-name').textContent = t.name;
        document.getElementById('ticket-patient-id').textContent = t.patientId;
        document.getElementById('ticket-dept').textContent = t.department;
        document.getElementById('ticket-doctor').textContent = t.doctor;
        
        let estWait = '---';
        if (t.status === 'Waiting') {
            const deptWaiting = tokens.filter(x => x.department === t.department && x.status === 'Waiting');
            const idx = deptWaiting.findIndex(x => x.tokenNo === t.tokenNo);
            estWait = `~${(idx + 1) * 10} mins`;
        } else if (t.status === 'Serving') {
            estWait = 'Immediate Consultation';
        } else {
            estWait = 'Completed';
        }
        document.getElementById('ticket-wait').textContent = estWait;
        document.getElementById('ticket-uid').textContent = t.uid;

        showModal('token-print-modal');
    }

    // Confirm print action
    document.getElementById('btn-ticket-print-confirm').addEventListener('click', () => {
        const tokenNo = document.getElementById('ticket-token-val').textContent;
        showToast('Print Command', `Token slip ${tokenNo} sent to Desk Printer.`, 'success');
        closeModal('token-print-modal');
    });


    // ==========================================================================
    // 7. Live Queue Simulation & Dashboard updates
    // ==========================================================================

    const simToggle = document.getElementById('queue-simulation-toggle');
    const queueWaitingBody = document.getElementById('queue-waiting-body');
    const queueCompletedBody = document.getElementById('queue-completed-body');
    const queueNextFive = document.getElementById('queue-next-five');

    let simIntervalId = null;

    function setupQueueView() {
        renderServingBoard();
        renderNextFive();
        renderQueueTables();
        updateQueueProgressBar();
    }

    function renderServingBoard() {
        const activeServing = tokens.find(t => t.status === 'Serving');
        const container = document.getElementById('serving-patient-container');

        if (activeServing) {
            document.getElementById('serving-token-num').textContent = activeServing.tokenNo;
            document.getElementById('serving-patient-name').textContent = activeServing.name;
            document.getElementById('serving-dept').innerHTML = `<i class="fa-solid fa-clinic-medical"></i> ${activeServing.department}`;
            document.getElementById('serving-doctor').innerHTML = `<i class="fa-solid fa-user-doctor"></i> ${activeServing.doctor}`;
        } else {
            document.getElementById('serving-token-num').textContent = '--';
            document.getElementById('serving-patient-name').textContent = 'No Active Patient';
            document.getElementById('serving-dept').innerHTML = `<i class="fa-solid fa-clinic-medical"></i> --`;
            document.getElementById('serving-doctor').innerHTML = `<i class="fa-solid fa-user-doctor"></i> --`;
        }
    }

    function renderNextFive() {
        const waiting = tokens.filter(t => t.status === 'Waiting');
        queueNextFive.innerHTML = '';

        if (waiting.length === 0) {
            queueNextFive.innerHTML = '<div class="empty-list-msg">No patients in queue line.</div>';
            return;
        }

        const next5 = waiting.slice(0, 5);
        next5.forEach((t, idx) => {
            const div = document.createElement('div');
            div.className = 'next-patient-row';
            div.innerHTML = `
                <div class="next-patient-info">
                    <span class="next-num-badge">${idx + 1}</span>
                    <span class="next-t-code">${t.tokenNo}</span>
                    <span class="next-name">${t.name}</span>
                </div>
                <span class="next-dept">${t.department}</span>
            `;
            queueNextFive.appendChild(div);
        });
    }

    function renderQueueTables() {
        const waiting = tokens.filter(t => t.status === 'Waiting');
        const completed = tokens.filter(t => t.status === 'Completed');

        document.getElementById('badge-waiting-count').textContent = `${waiting.length} Patients`;
        document.getElementById('badge-completed-count').textContent = `${completed.length} Done`;

        // Draw waiting table
        queueWaitingBody.innerHTML = '';
        if (waiting.length === 0) {
            queueWaitingBody.innerHTML = '<tr><td colspan="6" class="text-center">No patients waiting.</td></tr>';
        } else {
            waiting.forEach((t, idx) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="text-semibold text-primary">${t.tokenNo}</td>
                    <td>${t.name}</td>
                    <td>${t.department}</td>
                    <td>~${(idx + 1) * 10} mins</td>
                    <td><span class="priority-tag priority-normal">Normal</span></td>
                    <td>
                        <button class="btn btn-outline btn-sm action-serve" data-token="${t.tokenNo}">
                            <i class="fa-solid fa-circle-play text-primary"></i> Serve
                        </button>
                    </td>
                `;

                tr.querySelector('.action-serve').addEventListener('click', () => {
                    serveSpecificPatient(t.tokenNo);
                });

                queueWaitingBody.appendChild(tr);
            });
        }

        // Draw completed table
        queueCompletedBody.innerHTML = '';
        if (completed.length === 0) {
            queueCompletedBody.innerHTML = '<tr><td colspan="5" class="text-center">No completed tokens yet.</td></tr>';
        } else {
            completed.forEach(t => {
                const timeFinished = t.completedTime || '12:00 PM';
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="text-semibold text-muted">${t.tokenNo}</td>
                    <td>${t.name}</td>
                    <td>${t.department}</td>
                    <td>${t.doctor}</td>
                    <td class="text-semibold text-success">${timeFinished}</td>
                `;
                queueCompletedBody.appendChild(tr);
            });
        }
    }

    function updateQueueProgressBar() {
        const active = tokens.filter(t => t.status !== 'Cancelled');
        const completedCount = active.filter(t => t.status === 'Completed').length;
        const total = active.length;

        const percent = total > 0 ? Math.round((completedCount / total) * 100) : 0;

        document.getElementById('queue-percentage-text').textContent = `${percent}% Completed (${active.filter(t => t.status === 'Waiting').length} Waiting)`;
        document.getElementById('queue-progress-bar').style.width = `${percent}%`;
    }

    // Call Next patient in queue
    function serveNextPatient() {
        const currentServing = tokens.find(t => t.status === 'Serving');
        const nextWaiting = tokens.find(t => t.status === 'Waiting');

        if (!currentServing && !nextWaiting) {
            showToast('Clinic Queue', 'No patients left in the queue line.', 'info');
            return;
        }

        // Complete current patient consultation
        if (currentServing) {
            currentServing.status = 'Completed';
            currentServing.completedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            // Generate a mock diagnosis/history event automatically if not present!
            const exists = history.find(h => h.patientId === currentServing.patientId && h.date === getTodayDateString());
            if (!exists) {
                history.push({
                    patientId: currentServing.patientId,
                    date: getTodayDateString(),
                    time: currentServing.timestamp,
                    doctor: currentServing.doctor,
                    diagnosis: 'General systemic follow-up exam. Patient symptoms stabilized.',
                    medicines: 'Continue previous medical regime. Standard rest.',
                    reports: 'Regular OPD visit'
                });
            }
            logActivity(`Consultation finished for ${currentServing.name} (Token: ${currentServing.tokenNo}).`, 'success');
        }

        // Serve next patient
        if (nextWaiting) {
            nextWaiting.status = 'Serving';
            logActivity(`Token ${nextWaiting.tokenNo} called to Exam Room (Patient: ${nextWaiting.name}).`, 'info');
            showToast('Serving Patient', `Calling token ${nextWaiting.tokenNo} (${nextWaiting.name}) now!`, 'info');
            speakLobbyCall(nextWaiting.tokenNo, nextWaiting.department);
        } else {
            showToast('Queue Update', 'All waiting patients have been served.', 'success');
        }

        saveState();
        setupQueueView();
    }

    function serveSpecificPatient(tokenNo) {
        const currentServing = tokens.find(t => t.status === 'Serving');
        const targetToken = tokens.find(t => t.tokenNo === tokenNo);

        if (currentServing) {
            currentServing.status = 'Completed';
            currentServing.completedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            logActivity(`Consultation finished for ${currentServing.name} (Token: ${currentServing.tokenNo}).`, 'success');
        }

        if (targetToken) {
            targetToken.status = 'Serving';
            logActivity(`Token ${targetToken.tokenNo} called to Exam Room (Patient: ${targetToken.name}).`, 'info');
            showToast('Serving Patient', `Calling token ${targetToken.tokenNo} (${targetToken.name}) now!`, 'info');
            speakLobbyCall(targetToken.tokenNo, targetToken.department);
        }

        saveState();
        setupQueueView();
    }

    document.getElementById('btn-next-patient').addEventListener('click', serveNextPatient);

    // Queue Auto-Simulation Engine
    function startSimulation() {
        if (simIntervalId) return;

        simIntervalId = setInterval(() => {
            const waiting = tokens.filter(t => t.status === 'Waiting');
            const serving = tokens.find(t => t.status === 'Serving');

            // 70% chance to advance the queue if there's someone waiting or serving
            if (Math.random() < 0.7) {
                if (serving || waiting.length > 0) {
                    serveNextPatient();
                } else {
                    // Generate a random walk-in patient booking to keep the simulation active!
                    generateMockWalkIn();
                }
            }
        }, 15000); // Trigger every 15 seconds
    }

    function stopSimulation() {
        if (simIntervalId) {
            clearInterval(simIntervalId);
            simIntervalId = null;
        }
    }

    simToggle.addEventListener('change', () => {
        if (simToggle.checked) {
            startSimulation();
            showToast('Simulation Mode', 'Outpatient queue auto-simulation started.', 'info');
        } else {
            stopSimulation();
            showToast('Simulation Mode', 'Outpatient queue simulation paused.', 'warning');
        }
    });

    // Generate random patient appointment to simulate dynamic shifts
    function generateMockWalkIn() {
        const names = ['Michael Scott', 'Dwight Schrute', 'Jim Halpert', 'Pam Beesly', 'Angela Martin', 'Stanley Hudson', 'Oscar Martinez', 'Kevin Malone'];
        const mobilePref = '90123456';
        
        const randomName = names[Math.floor(Math.random() * names.length)];
        const randomAge = Math.floor(18 + Math.random() * 65);
        const randomGender = Math.random() > 0.5 ? 'Male' : 'Female';
        const randomMobile = mobilePref + Math.floor(10 + Math.random() * 89);
        
        // Find existing patient or create
        let patient = patients.find(p => p.name === randomName);
        if (!patient) {
            patient = {
                id: `PAT-${nextPatientIdNum}`,
                name: randomName,
                age: randomAge,
                gender: randomGender,
                mobile: randomMobile
            };
            patients.push(patient);
            nextPatientIdNum++;
        }

        // Choose a random department/doctor
        const activeDocs = doctors.filter(d => !d.leave);
        const randomDoc = activeDocs[Math.floor(Math.random() * activeDocs.length)];

        const appId = `APP-${nextAppIdNum}`;
        const appointment = {
            id: appId,
            patientId: patient.id,
            name: patient.name,
            department: randomDoc.specialty,
            doctor: randomDoc.name,
            date: getTodayDateString(),
            timeSlot: '02:00 PM - 03:00 PM',
            hasToken: false
        };

        appointments.push(appointment);
        nextAppIdNum++;

        logActivity(`Walk-in appointment registration ${appId} completed for ${patient.name}.`, 'info');
        issueTokenForAppointment(appointment);
        saveState();

        // Refresh view if active
        const activeSection = document.querySelector('.view-section.active');
        if (activeSection.id === 'queue') {
            setupQueueView();
        } else if (activeSection.id === 'token') {
            setupTokenView();
        }
    }

    // Start simulation initially
    if (simToggle.checked) {
        startSimulation();
    }

    // ==========================================================================
    // 8. Doctor Schedule Filters & search
    // ==========================================================================

    const doctorGrid = document.getElementById('doctor-grid-container');
    const doctorSearch = document.getElementById('doctor-search');
    const doctorFilters = document.getElementById('doctor-dept-filters');

    let currentSpecialtyFilter = 'all';

    function renderDoctors() {
        const query = doctorSearch.value.toLowerCase().trim();
        
        doctorGrid.innerHTML = '';

        const filtered = doctors.filter(doc => {
            const matchSpecialty = currentSpecialtyFilter === 'all' || doc.specialty === currentSpecialtyFilter;
            const matchName = doc.name.toLowerCase().includes(query) || doc.specialty.toLowerCase().includes(query);
            return matchSpecialty && matchName;
        });

        if (filtered.length === 0) {
            doctorGrid.innerHTML = `<div class="card card-wide text-center" style="padding: 40px;"><i class="fa-solid fa-user-slash large-icon"></i><h3>No medical practitioners found</h3><p>Try modifying your specialty filter or search keyword.</p></div>`;
            return;
        }

        filtered.forEach(doc => {
            const card = document.createElement('div');
            card.className = 'doctor-card';
            card.innerHTML = `
                <div class="doctor-card-top">
                    <div class="doctor-photo-wrapper">
                        <img src="${doc.photo}" alt="${doc.name}" class="doctor-photo">
                        <span class="status-indicator ${doc.leave ? 'status-leave' : 'status-active'}"></span>
                    </div>
                    <div class="doctor-meta">
                        <h3>${doc.name}</h3>
                        <span class="doctor-specialty">${doc.specialty}</span>
                    </div>
                </div>
                <div class="doctor-card-details">
                    <div class="doc-info-row">
                        <span class="lbl">Availability:</span>
                        <span class="val">${doc.days.join(', ')}</span>
                    </div>
                    <div class="doc-info-row">
                        <span class="lbl">Hours:</span>
                        <span class="val">${doc.time}</span>
                    </div>
                    <div class="doc-info-row">
                        <span class="lbl">Duty Status:</span>
                        <span class="val"><span class="doc-status-badge ${doc.leave ? 'status-cancelled' : 'status-completed'}">${doc.leave ? 'ON LEAVE' : 'ON DUTY'}</span></span>
                    </div>
                </div>
            `;
            doctorGrid.appendChild(card);
        });
    }

    // Search Box Listener
    doctorSearch.addEventListener('input', renderDoctors);

    // Specialty Buttons Filters
    doctorFilters.querySelectorAll('.btn-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            doctorFilters.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentSpecialtyFilter = btn.getAttribute('data-dept');
            renderDoctors();
        });
    });

    // ==========================================================================
    // 9. Patient EMR Medical History Records
    // ==========================================================================

    const historySearchInput = document.getElementById('history-search-input');
    const btnHistorySearch = document.getElementById('btn-history-search');
    const historyResultsList = document.getElementById('history-search-results');
    const historyDashboard = document.getElementById('patient-history-dashboard');
    const historyPlaceholder = document.getElementById('history-placeholder-prompt');

    let currentEMRPatient = null;

    function setupHistoryView() {
        if (currentEMRPatient) {
            loadPatientEMRDashboard(currentEMRPatient);
        } else {
            historyDashboard.classList.add('hidden');
            historyPlaceholder.classList.remove('hidden');
        }
    }

    function searchHistoryPatients() {
        const query = historySearchInput.value.toLowerCase().trim();
        if (!query) {
            showToast('EMR Lookup', 'Please input patient name, ID, or phone.', 'warning');
            return;
        }

        const filtered = patients.filter(p => 
            p.id.toLowerCase().includes(query) || 
            p.name.toLowerCase().includes(query) || 
            p.mobile.includes(query)
        );

        historyResultsList.innerHTML = '';

        if (filtered.length === 0) {
            historyResultsList.innerHTML = '<div class="search-results-item">No patient charts match query.</div>';
            return;
        }

        filtered.forEach(p => {
            const div = document.createElement('div');
            div.className = 'search-results-item';
            div.innerHTML = `
                <span><strong>${p.name}</strong> (${p.id})</span>
                <span class="search-result-phone">${p.mobile}</span>
            `;
            div.addEventListener('click', () => {
                currentEMRPatient = p;
                loadPatientEMRDashboard(p);
                historyResultsList.innerHTML = '';
                historySearchInput.value = '';
            });
            historyResultsList.appendChild(div);
        });
    }

    btnHistorySearch.addEventListener('click', searchHistoryPatients);
    historySearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            searchHistoryPatients();
        }
    });

    function loadPatientEMRDashboard(p) {
        historyPlaceholder.classList.add('hidden');
        historyDashboard.classList.remove('hidden');

        document.getElementById('hist-patient-name').textContent = p.name;
        document.getElementById('hist-patient-id').textContent = p.id;
        document.getElementById('hist-patient-age').textContent = `${p.age} Yrs`;
        document.getElementById('hist-patient-gender').textContent = p.gender;
        document.getElementById('hist-patient-mobile').textContent = p.mobile;

        renderTimeline(p.id);
    }

    function renderTimeline(patientId) {
        const timeline = document.getElementById('patient-visit-timeline');
        const records = history.filter(h => h.patientId === patientId);

        timeline.innerHTML = '';

        if (records.length === 0) {
            timeline.innerHTML = '<div class="timeline-empty"><i class="fa-solid fa-notes-medical" style="font-size: 2rem; margin-bottom: 8px;"></i><p>No previous case notes found for this patient.</p></div>';
            return;
        }

        // Sort descending by date
        const sorted = records.sort((a,b) => new Date(b.date) - new Date(a.date));

        sorted.forEach(rec => {
            const div = document.createElement('div');
            div.className = 'timeline-card';
            
            const dateObj = new Date(rec.date);
            const dateStr = dateObj.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });

            div.innerHTML = `
                <div class="timeline-header">
                    <span class="timeline-date-time"><i class="fa-regular fa-calendar-days"></i> ${dateStr} - ${rec.time}</span>
                    <span class="timeline-badge">${rec.doctor}</span>
                </div>
                <div class="timeline-content-body">
                    <div class="timeline-row">
                        <span class="lbl"><i class="fa-solid fa-stethoscope"></i> Diagnosis Notes</span>
                        <span class="val">${rec.diagnosis}</span>
                    </div>
                    <div class="timeline-row">
                        <span class="lbl"><i class="fa-solid fa-pills"></i> Rx Prescriptions</span>
                        <span class="val">${rec.medicines}</span>
                    </div>
                    ${rec.reports ? `
                    <div class="timeline-row">
                        <span class="lbl"><i class="fa-solid fa-file-invoice"></i> Reports / Lab Tests</span>
                        <span class="val">${rec.reports}</span>
                    </div>` : ''}
                </div>
            `;
            timeline.appendChild(div);
        });
    }

    // Add Diagnosis modal
    document.getElementById('btn-add-record').addEventListener('click', () => {
        const select = document.getElementById('record-doctor');
        select.innerHTML = '<option value="" disabled selected>Choose Doctor...</option>';
        doctors.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d.name;
            opt.textContent = `${d.name} (${d.specialty})`;
            select.appendChild(opt);
        });

        showModal('add-record-modal');
    });

    const addRecordForm = document.getElementById('add-record-form');
    addRecordForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const docName = document.getElementById('record-doctor').value;
        const diagnosisText = document.getElementById('record-diagnosis').value.trim();
        const medsText = document.getElementById('record-medicines').value.trim();
        const reportsText = document.getElementById('record-reports').value.trim();

        if (!docName || !diagnosisText || !medsText) {
            showToast('Input Error', 'Please fill in all mandatory fields.', 'warning');
            return;
        }

        const newRec = {
            patientId: currentEMRPatient.id,
            date: getTodayDateString(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            doctor: docName,
            diagnosis: diagnosisText,
            medicines: medsText,
            reports: reportsText
        };

        history.push(newRec);
        saveState();

        showToast('Chart Updated', 'Medical record appended to patient timeline.', 'success');
        closeModal('add-record-modal');
        addRecordForm.reset();

        renderTimeline(currentEMRPatient.id);
    });

    // ==========================================================================
    // 10. Global Search in top Navbar
    // ==========================================================================

    const globalSearch = document.getElementById('global-search');

    globalSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = globalSearch.value.trim().toLowerCase();
            if (!query) return;

            // Check if patient exists
            const foundPat = patients.find(p => 
                p.id.toLowerCase() === query || 
                p.name.toLowerCase().includes(query) || 
                p.mobile.includes(query)
            );

            if (foundPat) {
                currentEMRPatient = foundPat;
                switchView('history');
                showToast('Global Search', `Loaded Case Record for ${foundPat.name}.`, 'success');
                globalSearch.value = '';
                return;
            }

            // Check if doctor exists
            const foundDoc = doctors.find(d => d.name.toLowerCase().includes(query));
            if (foundDoc) {
                switchView('doctors');
                doctorSearch.value = foundDoc.name;
                renderDoctors();
                showToast('Global Search', `Located Doctor ${foundDoc.name}.`, 'success');
                globalSearch.value = '';
                return;
            }

            // Check if token exists
            const foundTok = tokens.find(t => t.tokenNo.toLowerCase() === query);
            if (foundTok) {
                switchView('token');
                tokenSearchInput.value = foundTok.tokenNo;
                renderTokensTable();
                showToast('Global Search', `Located Token ${foundTok.tokenNo}.`, 'success');
                globalSearch.value = '';
                return;
            }

            showToast('Search Result', 'No exact matches for Patient, Doctor, or Token ID.', 'warning');
        }
    });


    // ==========================================================================
    // 9. DEVELOPER PROFILE & FEEDBACK FORM LOGIC
    // ==========================================================================

    function setupDeveloperView() {
        // Form last updated date dynamically using Javascript
        const dateEl = document.getElementById('dev-last-updated');
        if (dateEl) {
            const now = new Date();
            const options = { year: 'numeric', month: 'short', day: 'numeric' };
            dateEl.textContent = now.toLocaleDateString('en-US', options);
        }
    }

    // Clipboards copy functionality
    const btnCopyPhone = document.getElementById('btn-copy-phone');
    if (btnCopyPhone) {
        btnCopyPhone.addEventListener('click', () => {
            const num = btnCopyPhone.getAttribute('data-copy');
            navigator.clipboard.writeText(num).then(() => {
                showToast('Copy Action', 'Phone number copied to clipboard!', 'success');
            }).catch(() => {
                showToast('Copy Failed', 'Unable to access clipboard.', 'warning');
            });
        });
    }

    const btnCopyEmail = document.getElementById('btn-copy-email');
    if (btnCopyEmail) {
        btnCopyEmail.addEventListener('click', () => {
            const emailVal = btnCopyEmail.getAttribute('data-copy');
            navigator.clipboard.writeText(emailVal).then(() => {
                showToast('Copy Action', 'Email address copied to clipboard!', 'success');
            }).catch(() => {
                showToast('Copy Failed', 'Unable to access clipboard.', 'warning');
            });
        });
    }

    // Developer Feedback Form submission
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (!feedbackForm.checkValidity()) {
                feedbackForm.classList.add('was-validated');
                showToast('Validation Error', 'Please complete all required fields.', 'warning');
                return;
            }

            const name = document.getElementById('feedback-name').value;
            const email = document.getElementById('feedback-email').value;
            const suggestions = document.getElementById('feedback-suggestions').value;
            const ratingInput = document.querySelector('input[name="rating"]:checked');
            const rating = ratingInput ? ratingInput.value : '5';

            const feedbackRecord = {
                name,
                email,
                rating,
                suggestions,
                date: new Date().toLocaleDateString()
            };

            const existingFeedback = JSON.parse(localStorage.getItem('apex_feedback')) || [];
            existingFeedback.push(feedbackRecord);
            localStorage.setItem('apex_feedback', JSON.stringify(existingFeedback));

            logActivity(`System review report logged by ${name} (${rating} stars rating).`, 'info');
            showToast('Feedback Logged', 'Thank you for your rating and suggestions!', 'success');

            feedbackForm.reset();
            feedbackForm.classList.remove('was-validated');
        });
    }


    // ==========================================================================
    // 10. FLOATING AI MEDICAL CHATBOT LOGIC
    // ==========================================================================

    const chatbotContainer = document.getElementById('chatbot-container');
    const chatbotTrigger = document.getElementById('chatbot-trigger');
    const chatbotCloseBtn = document.getElementById('chatbot-close-btn');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSendBtn = document.getElementById('chatbot-send-btn');

    if (chatbotTrigger) {
        chatbotTrigger.addEventListener('click', () => {
            chatbotContainer.classList.toggle('active');
            if (chatbotContainer.classList.contains('active')) {
                chatbotInput.focus();
                // Send initial greeting if empty
                if (chatbotMessages.children.length === 0) {
                    sendBotMessage("Hello! I am **CareBot**, your ApexCare virtual helper. How can I assist you today? You can ask me about:\n- **Symptoms** (e.g. fever, headache, chest pain)\n- **Kiosk Booking** help\n- **Lobby waiting** wait times");
                }
            }
        });
    }

    if (chatbotCloseBtn) {
        chatbotCloseBtn.addEventListener('click', () => {
            chatbotContainer.classList.remove('active');
        });
    }

    if (chatbotSendBtn) {
        chatbotSendBtn.addEventListener('click', handleChatbotSend);
    }

    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleChatbotSend();
            }
        });
    }

    function handleChatbotSend() {
        const query = chatbotInput.value.trim();
        if (!query) return;

        appendChatMessage(query, 'user');
        chatbotInput.value = '';

        // Bot thinking delay
        setTimeout(() => {
            processChatbotQuery(query);
        }, 600);
    }

    function appendChatMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `chat-msg ${sender}`;
        div.innerHTML = parseChatbotMarkdown(text);
        chatbotMessages.appendChild(div);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function sendBotMessage(text) {
        appendChatMessage(text, 'system');
    }

    function parseChatbotMarkdown(text) {
        let clean = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        clean = clean.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        return clean;
    }

    function processChatbotQuery(rawText) {
        const q = rawText.toLowerCase().trim();

        // 1. Symptom checking responses
        if (q.includes('chest pain') || q.includes('heart pain') || q.includes('breathing difficulty') || q.includes('shortness of breath')) {
            sendBotMessage("⚠️ **Urgent Alert!** If you are experiencing severe chest pain or breathing issues, please go to the nearest emergency room immediately. For scheduling routine consults, please choose the **Cardiology** department.\n\n<div class='bot-symptom-alert'><i class='fa-solid fa-triangle-exclamation'></i> Emergency warning: Seek immediate help if you have severe acute distress!</div>");
        } else if (q.includes('fever') || q.includes('headache') || q.includes('cough') || q.includes('cold') || q.includes('flu')) {
            sendBotMessage("Your symptoms are common indicators of viral infections (Flu, seasonal viral cold). We suggest consulting our **General Medicine** specialists or **Pediatrics** (for kids) for a complete examination.\n\nBe sure to drink plenty of fluids and rest.");
        } else if (q.includes('skin') || q.includes('rash') || q.includes('allergy') || q.includes('itching') || q.includes('pimple')) {
            sendBotMessage("For skin rashes, dermatological irritation, or systemic itching, please check-in for a consultation with our **Dermatology** specialist, **Dr. Chloe DuPont**.");
        } else if (q.includes('bone') || q.includes('joint') || q.includes('fracture') || q.includes('muscle pain') || q.includes('back pain')) {
            sendBotMessage("For bone fractures, joint fatigue, or muscle injuries, we recommend scheduling an appointment in our **Orthopedics** division with **Dr. Marcus Vance**.");
        } else if (q.includes('brain') || q.includes('nerve') || q.includes('paralysis') || q.includes('migraine')) {
            sendBotMessage("For nerve concerns or chronic migraines, check-in for **Neurology** (Note: **Dr. Julian Vance** is currently on leave, but booking queues remain active).");
        }
        // 2. Kiosk/Booking help
        else if (q.includes('book') || q.includes('appointment') || q.includes('kiosk') || q.includes('schedule') || q.includes('register')) {
            sendBotMessage("You can register your case and schedule OPD visits using our **Self-Service Kiosk Terminal**. Click the link below or navigate to the booking tab:\n\n<span class='bot-option-link' onclick='document.getElementById(\"quick-book-btn\").click(); chatbotContainer.classList.remove(\"active\");'>Open Kiosk Booking Console</span>");
        }
        // 3. Queue wait-times
        else if (q.includes('wait') || q.includes('queue') || q.includes('token') || q.includes('lobby') || q.includes('time')) {
            const waitingCount = tokens.filter(t => t.status === 'Waiting').length;
            const estMinutes = waitingCount * 10;
            sendBotMessage(`We currently have **${waitingCount} waiting patient tokens** in the lobby. Estimated average wait time is **${estMinutes} minutes**. View live statistics on our tracking board:\n\n<span class='bot-option-link' onclick='document.querySelector(\"[data-view=queue]\").click(); chatbotContainer.classList.remove(\"active\");'>View Live Queue Tracking</span>`);
        }
        // 4. Greetings
        else if (q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('greetings')) {
            sendBotMessage("Hi there! I am **CareBot**, your automated health helper. How can I assist you? Try asking me about symptoms (e.g. fever, headache) or wait-times.");
        } else if (q.includes('thank') || q.includes('thanks') || q.includes('helped')) {
            sendBotMessage("Glad I could help! Wishing you good health. Let me know if you have other queries.");
        } else {
            sendBotMessage("I didn't quite capture that query. Please specify your symptoms (fever, chest pain, skin rash) or ask about 'kiosk booking' / 'queue wait-times'.");
        }
    }


    // ==========================================================================
    // 11. KIOSK MULTI-LANGUAGE TRANSLATION LOGIC
    // ==========================================================================

    const KIOSK_TRANSLATIONS = {
        en: {
            kiosk_title: "Self-Service Kiosk Terminal",
            kiosk_welcome_desc: "Register, search, schedule appointments, and print slips using the interactive ATM console.",
            screen_welcome_h4: "Welcome to ApexCare Health",
            screen_welcome_p: "Please select an option from the screen menu below to begin.",
            btn_new_reg: "New Patient Registration",
            btn_exist_pat: "Existing Patient Login",
            btn_manage_book: "Manage Bookings",
            btn_queue_status: "Lobby Queue Status",
            screen_search_h4: "Patient EMR Search",
            screen_search_p: "Enter your Mobile Number or Patient ID to retrieve EMR details.",
            lbl_phone_id: "Patient Mobile or ID Code:",
            screen_form_h4: "Patient Demographics Registration",
            screen_form_p: "Please verify patient credentials. All marked fields are mandatory.",
            lbl_name: "Patient Full Name",
            lbl_age: "Age",
            lbl_gender: "Gender",
            lbl_mobile: "Mobile Number",
            screen_dept_h4: "Select Specialty Department",
            screen_dept_p: "Choose clinical specialization for appointment request.",
            screen_doc_h4: "Select Medical Practitioner & Shift Slot",
            screen_doc_p: "Choose doctor profile and available appointment schedule.",
            screen_confirm_h4: "Transaction Review",
            screen_confirm_p: "Verify your details. Press \"Edit Info\" to modify or \"Confirm\" to print token slip.",
            btn_edit: "Edit Info",
            btn_confirm: "Confirm & Print",
            btn_cancel: "Cancel",
            btn_back: "Back",
            btn_next: "Review Receipt",
            lbl_dept: "Department",
            lbl_doc: "Consultant Doctor",
            lbl_datetime: "Date & Time",
            lbl_slots: "Available Time Slots"
        },
        hi: {
            kiosk_title: "स्वयं-सेवा किओस्क टर्मिनल",
            kiosk_welcome_desc: "इंटरैक्टिव एटीएम कंसोल का उपयोग करके पंजीकरण करें, खोजें, अपॉइंटमेंट शेड्यूल करें और पर्ची प्रिंट करें।",
            screen_welcome_h4: "एपेक्सकेयर हेल्थ में आपका स्वागत है",
            screen_welcome_p: "शुरू करने के लिए कृपया नीचे दिए गए स्क्रीन मेनू से एक विकल्प चुनें।",
            btn_new_reg: "नया मरीज पंजीकरण",
            btn_exist_pat: "मौजूदा मरीज लॉगिन",
            btn_manage_book: "अपॉइंटमेंट प्रबंधित करें",
            btn_queue_status: "लॉबी कतार स्थिति",
            screen_search_h4: "मरीज EMR खोज",
            screen_search_p: "विवरण प्राप्त करने के लिए अपना मोबाइल नंबर या मरीज आईडी दर्ज करें।",
            lbl_phone_id: "मरीज का मोबाइल या आईडी कोड:",
            screen_form_h4: "मरीज जनसांख्यिकी पंजीकरण",
            screen_form_p: "कृपया मरीज की साख सत्यापित करें। सभी चिन्हित फ़ील्ड अनिवार्य हैं।",
            lbl_name: "मरीज का पूरा नाम",
            lbl_age: "उम्र",
            lbl_gender: "लिंग",
            lbl_mobile: "मोबाइल नंबर",
            screen_dept_h4: "विशेषता विभाग चुनें",
            screen_dept_p: "अपॉइंटमेंट अनुरोध के लिए नैदानिक विशेषज्ञता चुनें।",
            screen_doc_h4: "चिकित्सक और शिफ्ट स्लॉट चुनें",
            screen_doc_p: "डॉक्टर प्रोफ़ाइल और उपलब्ध अपॉइंटमेंट शेड्यूल चुनें।",
            screen_confirm_h4: "लेन-देन समीक्षा",
            screen_confirm_p: "अपने विवरण सत्यापित करें। संशोधित करने के लिए \"Edit Info\" या टोकन पर्ची प्रिंट करने के लिए \"Confirm\" दबाएं।",
            btn_edit: "विवरण संपादित करें",
            btn_confirm: "पुष्टि करें और प्रिंट करें",
            btn_cancel: "रद्द करें",
            btn_back: "पीछे",
            btn_next: "रसीद समीक्षा",
            lbl_dept: "विभाग",
            lbl_doc: "परामर्शदाता डॉक्टर",
            lbl_datetime: "दिनांक और समय",
            lbl_slots: "उपलब्ध समय स्लॉट"
        },
        gu: {
            kiosk_title: "સ્વયં-સેવા કિઓસ્ક ટર્મિનલ",
            kiosk_welcome_desc: "ઇન્ટરેક્ટિવ એટીએમ કન્સોલનો ઉપયોગ કરીને નોંધણી કરો, શોધો, એપોઇન્ટમેન્ટ શેડ્યૂલ કરો અને સ્લિપ પ્રિન્ટ કરો.",
            screen_welcome_h4: "એપેક્સકેર હેલ્થમાં આપનું સ્વાગત છે",
            screen_welcome_p: "શરૂ કરવા માટે કૃપા કરીને નીચેના સ્ક્રીન મેનૂમાંથી એક વિકલ્પ પસંદ કરો.",
            btn_new_reg: "નવા દર્દીની નોંધણી",
            btn_exist_pat: "હાલના દર્દી લોગિન",
            btn_manage_book: "એપોઇન્ટમેન્ટ મેનેજ કરો",
            btn_queue_status: "લોબી કતાર સ્થિતિ",
            screen_search_h4: "દર્દી EMR શોધ",
            screen_search_p: "વિગતો મેળવવા માટે તમારો મોબાઈલ નંબર કે દર્દી આઈડી દાખલ કરો.",
            lbl_phone_id: "દર્દીનો મોબાઈલ કે આઈડી કોડ:",
            screen_form_h4: "દર્દી વસ્તીવિષયક નોંધણી",
            screen_form_p: "કૃપા કરીને દર્દીની ઓળખ ચકાસો. ચિહ્નિત કરેલ તમામ ક્ષેત્રો ફરજિયાત છે.",
            lbl_name: "દર્દીનું પૂરું નામ",
            lbl_age: "અહિયાં ઉંમર",
            lbl_gender: "લિંગ",
            lbl_mobile: "મોબાઇલ નંબર",
            screen_dept_h4: "ખાસ વિભાગ પસંદ કરો",
            screen_dept_p: "એપોઇન્ટમેન્ટ વિનંતી માટે ક્લિનિકલ વિશેષતા પસંદ કરો.",
            screen_doc_h4: "તબીબ અને શિફ્ટ સ્લોટ પસંદ કરો",
            screen_doc_p: "ડૉક્ટર પ્રોફાઇલ અને ઉપલબ્ધ એપોઇન્ટમેન્ટ શેડ્યૂલ પસંદ કરો.",
            screen_confirm_h4: "વ્યવહાર સમીક્ષા",
            screen_confirm_p: "તમારી વિગતો ચકાસો. સુધારવા માટે \"Edit Info\" અથવા પ્રિન્ટ કરવા માટે \"Confirm\" દબાવો.",
            btn_edit: "માહિતી સુધારો",
            btn_confirm: "કન્ફર્મ અને પ્રિન્ટ",
            btn_cancel: "રદ કરો",
            btn_back: "પાછા",
            btn_next: "રસીદ સમીક્ષા",
            lbl_dept: "વિભાગ",
            lbl_doc: "સલાહકાર ડૉક્ટર",
            lbl_datetime: "તારીખ અને સમય",
            lbl_slots: "ઉપલબ્ધ સમય સ્લોટ્સ"
        },
        ne: {
                kiosk_title: "सेल्फ-सर्भिस किओस्क टर्मिनल",
                kiosk_welcome_desc: "अन्तर्क्रियात्मक ATM कन्सोल प्रयोग गरेर दर्ता गर्नुहोस्, खोज्नुहोस्, भेटघाट तालिका बनाउनुहोस्, र स्लिपहरू छाप्नुहोस्।",
                screen_welcome_h4: "ApexCare Health मा स्वागत छ",
                screen_welcome_p: "सुरु गर्न तलको स्क्रिन मेनुबाट एउटा विकल्प चयन गर्नुहोस्।",
                btn_new_reg: "नयाँ बिरामी दर्ता",
                btn_exist_pat: "अवस्थित बिरामी लगइन",
                btn_manage_book: "बुकिङ व्यवस्थापन गर्नुहोस्",
                btn_queue_status: "लबी क्यु स्थिति",
                screen_search_h4: "बिरामी EMR खोज",
                screen_search_p: "EMR विवरणहरू पुन: प्राप्त गर्न आफ्नो मोबाइल नम्बर वा बिरामी ID प्रविष्ट गर्नुहोस्।",
                lbl_phone_id: "बिरामी मोबाइल वा आईडी कोड:",
                screen_form_h4: "बिरामी जनसांख्यिकी दर्ता",
                screen_form_p: "कृपया बिरामी प्रमाणहरू प्रमाणित गर्नुहोस्। सबै चिन्ह लगाइएका क्षेत्रहरू हुन् अनिवार्य।",
                lbl_name: "बिरामीको पूरा नाम",
                lbl_age: "उमेर",
                lbl_gender: "लिङ्ग",
                lbl_mobile: "मोबाइल नम्बर",
                screen_dept_h4: "विशेषज्ञता विभाग चयन गर्नुहोस्",
                screen_dept_p: "अपोइन्टमेन्ट अनुरोधको लागि क्लिनिकल विशेषज्ञता छनौट गर्नुहोस्।",
                screen_doc_h4: "चिकित्सा व्यवसायी र शिफ्ट स्लट चयन गर्नुहोस्",
                screen_doc_p: "डाक्टर प्रोफाइल र उपलब्ध अपोइन्टमेन्ट तालिका छनौट गर्नुहोस्।",
                screen_confirm_h4: "लेनदेन समीक्षा",
                screen_confirm_p: "आफ्नो विवरणहरू प्रमाणित गर्नुहोस्। परिमार्जन गर्न \"जानकारी सम्पादन गर्नुहोस्\" वा टोकन स्लिप छाप्न \"पुष्टि\" थिच्नुहोस्।",
                btn_edit: "जानकारी सम्पादन गर्नुहोस्",
                btn_confirm: "पुष्टि र छाप्नुहोस्",
                btn_cancel: "रद्द गर्नुहोस्",
                btn_back: "पछाडि",
                btn_next: "रसिद समीक्षा गर्नुहोस्",
                lbl_dept: "विभाग",
                lbl_doc: "परामर्शदाता डाक्टर",
                lbl_datetime: "मिति र समय",
                lbl_slots: "उपलब्ध समय स्लटहरू"
                },
    };

    let currentKioskLang = 'en';

    function applyKioskLanguage(lang) {
        currentKioskLang = lang;
        const t = KIOSK_TRANSLATIONS[lang];
        if (!t) return;

        // Toggle buttons active classes
        document.querySelectorAll('#kiosk-lang-selector .lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Booking header translation
        document.querySelector('#booking .page-title-area h2').textContent = t.kiosk_title;
        document.querySelector('#booking .page-title-area p').textContent = t.kiosk_welcome_desc;

        // Welcome screen options translation
        document.querySelector('#kiosk-panel-welcome h4').textContent = t.screen_welcome_h4;
        document.querySelector('#kiosk-panel-welcome p').textContent = t.screen_welcome_p;
        document.getElementById('kiosk-btn-welcome-new').innerHTML = `<i class="fa-solid fa-user-plus"></i> ${t.btn_new_reg}`;
        document.getElementById('kiosk-btn-welcome-existing').innerHTML = `<i class="fa-solid fa-id-card"></i> ${t.btn_exist_pat}`;
        document.getElementById('kiosk-btn-welcome-manage').innerHTML = `<i class="fa-solid fa-calendar-check"></i> ${t.btn_manage_book}`;
        document.getElementById('kiosk-btn-welcome-queue').innerHTML = `<i class="fa-solid fa-users"></i> ${t.btn_queue_status}`;

        // Search lookup screen translations
        document.querySelector('#kiosk-panel-search h4').textContent = t.screen_search_h4;
        document.querySelector('#kiosk-panel-search p').textContent = t.screen_search_p;
        document.querySelector('label[for="kiosk-search-input"]').textContent = t.lbl_phone_id;
        document.getElementById('kiosk-search-cancel-btn').innerHTML = `<i class="fa-solid fa-arrow-left"></i> ${t.btn_back}`;
        document.getElementById('kiosk-btn-search-trigger').innerHTML = `${t.btn_next} <i class="fa-solid fa-arrow-right"></i>`;

        // Patient demographics form translations
        document.querySelector('#kiosk-panel-form h4').textContent = t.screen_form_h4;
        document.querySelector('#kiosk-panel-form p').textContent = t.screen_form_p;
        document.querySelector('label[for="kiosk-reg-name"]').innerHTML = `${t.lbl_name} <span class="required">*</span>`;
        document.querySelector('label[for="kiosk-reg-age"]').innerHTML = `${t.lbl_age} <span class="required">*</span>`;
        document.querySelector('label[for="kiosk-reg-gender"]').innerHTML = `${t.lbl_gender} <span class="required">*</span>`;
        document.querySelector('label[for="kiosk-reg-mobile"]').innerHTML = `${t.lbl_mobile} <span class="required">*</span>`;
        document.getElementById('kiosk-btn-form-back').innerHTML = `<i class="fa-solid fa-arrow-left"></i> ${t.btn_back}`;
        document.getElementById('kiosk-btn-form-next').innerHTML = `Next Specialty <i class="fa-solid fa-arrow-right"></i>`;

        // Specialties translation
        document.querySelector('#kiosk-panel-dept-select h4').textContent = t.screen_dept_h4;
        document.querySelector('#kiosk-panel-dept-select p').textContent = t.screen_dept_p;
        document.getElementById('kiosk-btn-dept-back').innerHTML = `<i class="fa-solid fa-arrow-left"></i> ${t.btn_back}`;

        // Doctor list screen translations
        document.querySelector('#kiosk-panel-doc-select h4').textContent = t.screen_doc_h4;
        document.querySelector('#kiosk-panel-doc-select p').textContent = t.screen_doc_p;
        document.querySelector('#kiosk-panel-doc-select .kiosk-select-sub-panel:first-child h5').textContent = "Available Doctors";
        document.querySelector('#kiosk-panel-doc-select .kiosk-select-sub-panel:last-child h5').textContent = t.lbl_slots;
        document.getElementById('kiosk-btn-doc-back').innerHTML = `<i class="fa-solid fa-arrow-left"></i> ${t.btn_back}`;
        document.getElementById('kiosk-btn-doc-next').innerHTML = `${t.btn_next} <i class="fa-solid fa-arrow-right"></i>`;

        // Review receipt translation
        document.querySelector('#kiosk-panel-confirm h4').textContent = t.screen_confirm_h4;
        document.querySelector('#kiosk-panel-confirm p').textContent = t.screen_confirm_p;
        document.querySelector('#kiosk-panel-confirm .receipt-header h5').textContent = "APEXCARE OUTPATIENT TICKET";

        const receiptRows = document.querySelectorAll('#kiosk-panel-confirm .receipt-row');
        if (receiptRows.length >= 7) {
            receiptRows[0].querySelector('.lbl').textContent = t.lbl_name + ":";
            receiptRows[1].querySelector('.lbl').textContent = "Patient ID:";
            receiptRows[2].querySelector('.lbl').textContent = t.lbl_age + " / " + t.lbl_gender + ":";
            receiptRows[3].querySelector('.lbl').textContent = t.lbl_mobile + ":";
            receiptRows[4].querySelector('.lbl').textContent = t.lbl_dept + ":";
            receiptRows[5].querySelector('.lbl').textContent = t.lbl_doc + ":";
            receiptRows[6].querySelector('.lbl').textContent = t.lbl_datetime + ":";
        }

        document.getElementById('kiosk-btn-confirm-cancel').innerHTML = `<i class="fa-solid fa-xmark"></i> ${t.btn_cancel}`;
        document.getElementById('kiosk-btn-confirm-edit').innerHTML = `<i class="fa-solid fa-pen"></i> ${t.btn_edit}`;
        document.getElementById('kiosk-btn-confirm-submit').innerHTML = `<i class="fa-solid fa-check-double"></i> ${t.btn_confirm}`;
    }

    // Set translation click hooks
    document.querySelectorAll('#kiosk-lang-selector .lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const lang = btn.getAttribute('data-lang');
            applyKioskLanguage(lang);
            showToast('Language Swapped', `Kiosk set to ${btn.textContent}.`, 'info');
        });
    });
 
 
    // ==========================================================================
    // 12. TEXT-TO-SPEECH ANNOUNCEMENTS & DOCTOR CONSULT CONSOLE LOGIC
    // ==========================================================================
 
    // Speaks the patient token call out loud in clear speech synthesiser
    function speakLobbyCall(tokenNo, deptName) {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel(); // kill existing calls
            const utterance = new SpeechSynthesisUtterance();
            // Spell out token letter by letter (e.g. C A R 0 0 1) for clarity
            const spelledToken = tokenNo.split('').join(' ');
            utterance.text = `Attention please. Patient with Token number ${spelledToken}, please proceed to the ${deptName} consultation room.`;
            utterance.volume = 1.0;
            utterance.rate = 0.85;
            utterance.pitch = 1.0;
            window.speechSynthesis.speak(utterance);
        }
    }
 
    // Active consultation token in the doctor console room
    let docConsoleActiveToken = null;
 
    function setupDocConsole() {
        const select = document.getElementById('doc-console-active-doctor');
        if (!select) return;
 
        // Populate doctor profiles selection options
        select.innerHTML = '';
        doctors.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d.name;
            opt.textContent = `${d.name} (${d.specialty})`;
            select.appendChild(opt);
        });
 
        // Bind change hook
        select.removeEventListener('change', handleDocConsoleSelectionChange);
        select.addEventListener('change', handleDocConsoleSelectionChange);
 
        // Initial load
        handleDocConsoleSelectionChange();
    }
 
    function handleDocConsoleSelectionChange() {
        // Clear active exam room card values
        docConsoleActiveToken = null;
        document.getElementById('exam-patient-empty').classList.remove('hidden');
        document.getElementById('exam-patient-active').classList.add('hidden');
        document.getElementById('diagnosis-entry-card').classList.add('disabled');
        document.getElementById('doc-prescription-form').reset();
 
        renderDocConsoleWaitlist();
    }
 
    function renderDocConsoleWaitlist() {
        const activeDocName = document.getElementById('doc-console-active-doctor').value;
        const tbody = document.getElementById('doc-room-waitlist-body');
        if (!tbody) return;
 
        tbody.innerHTML = '';
        const docObj = doctors.find(d => d.name === activeDocName);
        if (!docObj) return;
 
        // Filter doctor specific clinic waiting list for today
        const docTokens = tokens.filter(t => t.department === docObj.specialty && (t.status === 'Waiting' || t.status === 'Serving'));
 
        if (docTokens.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">No queue tokens remaining for your department today.</td></tr>';
            return;
        }
 
        docTokens.forEach((t, idx) => {
            const tr = document.createElement('tr');
            const triageStr = t.triage === 'Critical' 
                ? '<span style="color: var(--danger); font-weight: 700;"><i class="fa-solid fa-triangle-exclamation"></i> Critical</span>'
                : '<span style="color: var(--text-muted);">Normal</span>';
            const waitTime = t.status === 'Serving' ? 'Serving Now' : `~${(idx + 1) * 10} mins`;
 
            tr.innerHTML = `
                <td><strong>${t.tokenNo}</strong></td>
                <td>${t.name}</td>
                <td><span class="hist-id-badge">${t.patientId}</span></td>
                <td>${triageStr}</td>
                <td>${waitTime}</td>
                <td>${t.timestamp}</td>
                <td><span class="badge ${t.status === 'Serving' ? 'status-serving' : 'status-waiting'}">${t.status}</span></td>
            `;
            tbody.appendChild(tr);
        });
    }
 
    // Button Call Next Patient inside Doctor Console Room
    const btnCallNext = document.getElementById('btn-doc-call-next');
    if (btnCallNext) {
        btnCallNext.addEventListener('click', () => {
            const activeDocName = document.getElementById('doc-console-active-doctor').value;
            const docObj = doctors.find(d => d.name === activeDocName);
            if (!docObj) return;
 
            // Complete previous consultation first if left hanging serving
            const previousServing = tokens.find(t => t.department === docObj.specialty && t.status === 'Serving');
            if (previousServing) {
                previousServing.status = 'Completed';
                previousServing.completedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                // Auto prescription backup
                const exists = history.find(h => h.patientId === previousServing.patientId && h.date === getTodayDateString());
                if (!exists) {
                    history.push({
                        patientId: previousServing.patientId,
                        date: getTodayDateString(),
                        time: previousServing.timestamp,
                        doctor: previousServing.doctor,
                        diagnosis: 'Follow-up exam completed. Symptoms resolved.',
                        medicines: 'General regime complete.',
                        reports: 'Routine checkup'
                    });
                }
            }
 
            // Find next waiting patient for doctor's department (critical is sorted first automatically)
            const nextPatientToken = tokens.find(t => t.department === docObj.specialty && t.status === 'Waiting');
            if (!nextPatientToken) {
                handleDocConsoleSelectionChange(); // Reset cards
                showToast('Console Desk', 'No waiting patients in queue list today.', 'info');
                saveState();
                return;
            }
 
            // Set serving status
            nextPatientToken.status = 'Serving';
            docConsoleActiveToken = nextPatientToken;
 
            // Update Exam Room UI details
            document.getElementById('exam-patient-empty').classList.add('hidden');
            document.getElementById('exam-patient-active').classList.remove('hidden');
            document.getElementById('exam-patient-name-val').textContent = nextPatientToken.name;
            document.getElementById('exam-patient-token-val').textContent = nextPatientToken.tokenNo;
            document.getElementById('exam-patient-id-val').textContent = nextPatientToken.patientId;
 
            // Get patient age/gender details
            const pObj = patients.find(p => p.id === nextPatientToken.patientId);
            document.getElementById('exam-patient-age-gender-val').textContent = pObj ? `${pObj.age} Yrs / ${pObj.gender}` : '--';
            document.getElementById('exam-patient-phone-val').textContent = pObj ? pObj.mobile : '--';
 
            // Handle emergency priority badge visual toggles
            const triageBadge = document.getElementById('exam-patient-triage');
            if (nextPatientToken.triage === 'Critical') {
                triageBadge.classList.remove('hidden');
            } else {
                triageBadge.classList.add('hidden');
            }
 
            // Enable diagnosis panel card
            document.getElementById('diagnosis-entry-card').classList.remove('disabled');
            
            // Speak vocal alert
            speakLobbyCall(nextPatientToken.tokenNo, nextPatientToken.department);
            logActivity(`Doctor ${docObj.name} called patient ${nextPatientToken.name} (${nextPatientToken.tokenNo}).`, 'info');
            showToast('Lobby Call', `Speaking announcement for ${nextPatientToken.tokenNo}.`, 'success');
 
            saveState();
            renderDocConsoleWaitlist();
        });
    }
 
    // Button skip active consultation
    const btnDocSkip = document.getElementById('btn-doc-skip');
    if (btnDocSkip) {
        btnDocSkip.addEventListener('click', () => {
            if (!docConsoleActiveToken) {
                showToast('Console Action', 'No active patient to skip.', 'warning');
                return;
            }
            docConsoleActiveToken.status = 'Waiting';
            showToast('Skipped', `Patient ${docConsoleActiveToken.name} returned to waitlist.`, 'info');
            logActivity(`Consultation skipped for token ${docConsoleActiveToken.tokenNo}.`, 'warning');
            
            handleDocConsoleSelectionChange();
            saveState();
        });
    }
 
    // Submit prescription findings & diagnosis
    const prescForm = document.getElementById('doc-prescription-form');
    if (prescForm) {
        prescForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!docConsoleActiveToken) return;
 
            if (!prescForm.checkValidity()) {
                prescForm.classList.add('was-validated');
                showToast('Verification', 'Please enter diagnosis and medicines.', 'warning');
                return;
            }
 
            const diagNotes = document.getElementById('doc-diag-notes').value.trim();
            const medsMeds = document.getElementById('doc-presc-meds').value.trim();
            const testTests = document.getElementById('doc-presc-reports').value.trim();
 
            // Populate Invoicing Invoice details fields
            document.getElementById('invoice-date-time-val').textContent = `${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} | ${getTodayDateString()}`;
            document.getElementById('inv-patient-name').textContent = docConsoleActiveToken.name;
            document.getElementById('inv-patient-id').textContent = docConsoleActiveToken.patientId;
            document.getElementById('inv-patient-doctor').textContent = docConsoleActiveToken.doctor;
            document.getElementById('inv-patient-dept').textContent = docConsoleActiveToken.department;
 
            document.getElementById('inv-prescription-diagnosis').textContent = diagNotes;
            document.getElementById('inv-prescription-meds').textContent = medsMeds;
            
            const labsPrescRow = document.getElementById('inv-prescription-labs-row');
            if (testTests) {
                labsPrescRow.classList.remove('hidden');
                document.getElementById('inv-prescription-labs').textContent = testTests;
                document.getElementById('inv-labs-row').classList.remove('hidden');
            } else {
                labsPrescRow.classList.add('hidden');
                document.getElementById('inv-labs-row').classList.add('hidden');
            }
 
            // Calculate GST fees
            const consultFee = 500;
            const labsFee = testTests ? 350 : 0;
            const tax = Math.round((consultFee + labsFee) * 0.18);
            const total = consultFee + labsFee + tax;
 
            document.getElementById('inv-fee-consult').textContent = `₹${consultFee.toFixed(2)}`;
            document.getElementById('inv-fee-labs').textContent = `₹${labsFee.toFixed(2)}`;
            document.getElementById('inv-fee-tax').textContent = `₹${tax.toFixed(2)}`;
            document.getElementById('inv-fee-total').textContent = `₹${total.toFixed(2)}`;
 
            // Reset modal pane visibility
            document.getElementById('invoice-payment-pane').classList.remove('hidden');
            document.getElementById('invoice-payment-success').classList.add('hidden');
 
            // Launch modal overlay
            showModal('invoice-modal');
        });
    }
 
    // Modal Invoicing Pay Button trigger
    const btnPayInvoice = document.getElementById('btn-pay-invoice');
    if (btnPayInvoice) {
        btnPayInvoice.addEventListener('click', () => {
            if (!docConsoleActiveToken) return;
 
            const diagNotes = document.getElementById('doc-diag-notes').value.trim();
            const medsMeds = document.getElementById('doc-presc-meds').value.trim();
            const testTests = document.getElementById('doc-presc-reports').value.trim();
 
            // Step 1: Save consultation record directly into patient History (EMR)
            const newHistoryItem = {
                patientId: docConsoleActiveToken.patientId,
                date: getTodayDateString(),
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                doctor: docConsoleActiveToken.doctor,
                diagnosis: diagNotes,
                medicines: medsMeds,
                reports: testTests || 'None Recommended'
            };
            history.push(newHistoryItem);
 
            // Step 2: Set serving token in queue list to Completed
            docConsoleActiveToken.status = 'Completed';
            docConsoleActiveToken.completedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
 
            // Toggle view to showing dynamic Paid barcode receipts
            const paidUid = `INV-${Math.floor(10000 + Math.random() * 90000)}-APX`;
            document.getElementById('inv-paid-uid').textContent = paidUid;
            
            document.getElementById('invoice-payment-pane').classList.add('hidden');
            document.getElementById('invoice-payment-success').classList.remove('hidden');
 
            logActivity(`Consultation paid. EMR timeline added for ${docConsoleActiveToken.name} (Invoice: ${paidUid}).`, 'success');
            showToast('Billing Paid', 'OPD consultation payment archived.', 'success');
 
            saveState();
        });
    }
 
    // Button download prescription
    const btnDownloadPresc = document.getElementById('btn-download-prescription');
    if (btnDownloadPresc) {
        btnDownloadPresc.addEventListener('click', () => {
            showToast('Download Slip', 'Prescription receipt saved to local disk.', 'success');
            closeModal('invoice-modal');
            handleDocConsoleSelectionChange(); // Reset doctor room console dashboard cards
        });
    }
 
    const modalInvoiceClose = document.getElementById('invoice-modal-close');
    if (modalInvoiceClose) {
        modalInvoiceClose.addEventListener('click', () => {
            closeModal('invoice-modal');
        });
    }


    // Initial setup
    saveState(); // Trigger initial counter calculations
});


