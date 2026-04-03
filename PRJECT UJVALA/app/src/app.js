// Graceful error handling instead of nuclear alerts
window.onerror = function (msg, url, line) {
    console.error('JavaScript Error:', { msg, url, line });
    // Store error for debugging but don't crash the app
    localStorage.setItem('last_error', JSON.stringify({ msg, url, line, timestamp: Date.now() }));
    return true; // Prevent default alert
};
window.onunhandledrejection = function (event) {
    console.error('Unhandled Promise Rejection:', event.reason);
    // Store error for debugging but don't crash the app
    localStorage.setItem('last_promise_error', JSON.stringify({ reason: event.reason, timestamp: Date.now() }));
    event.preventDefault(); // Prevent default alert
};
console.log('App Script Starting...');

import { BiometricAuth } from '@aparajita/capacitor-biometric-auth';
import { BleClient } from '@capacitor-community/bluetooth-le';
import { CapacitorHttp, Capacitor } from '@capacitor/core';

// Global App Logic for Smart Attendance Native App

// Global App Logic for Smart Attendance Native App

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Enhanced BLE initialization with better error handling and permissions
let bleInitialized = false;
const initializeBLE = async () => {
    if (bleInitialized) return true;

    // Check if running on web browser - BLE not available in web
    if (Capacitor.getPlatform() === 'web') {
        console.warn('BLE not available in web browser - please run on mobile device');
        return false;
    }

    try {
        console.log('Initializing BLE...');

        // Check if platform supports BLE
        if (!Capacitor.isPluginAvailable('BluetoothLe')) {
            throw new Error('BLE plugin not available on this platform');
        }

        await BleClient.initialize();
        bleInitialized = true;
        console.log('Bluetooth LE Initialized successfully');

        if (Capacitor.getPlatform() === 'android') {
            // Request Bluetooth enablement
            await BleClient.requestEnable().catch((e) => {
                console.warn('Bluetooth enable request failed:', e);
            });
        }
        return true;
    } catch (e) {
        console.error('BLE Init Failure:', e);
        // Provide user-friendly error message
        const errorMsg = e?.message || String(e);
        if (errorMsg.includes('plugin')) {
            console.warn('BLE not available - running on unsupported platform');
        } else {
            console.error('BLE initialization failed:', errorMsg);
        }
        return false;
    }
};

function applyTheme(theme) {
    const root = document.documentElement;
    if (theme === 'dark') {
        root.classList.add('dark');
        root.classList.remove('light');
    } else {
        root.classList.remove('dark');
        root.classList.add('light');
    }
}

function apiUrl(path) {
    if (!API_BASE_URL) {
        // No hardcoded fallback; fail fast so API connectivity issues are obvious.
        throw new Error('Missing VITE_API_BASE_URL. Set it in your Vite environment.');
    }
    return `${API_BASE_URL}${path}`;
}

async function apiFetch(path, options = {}) {
    const token = localStorage.getItem('auth_token');
    const headers = { ...(options.headers || {}) };

    // Default JSON header unless caller is sending FormData.
    if (!(options.body instanceof FormData) && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
    }
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const requestOptions = {
        url: apiUrl(path),
        method: options.method || 'GET',
        headers: headers,
        data: options.body ? (typeof options.body === 'string' ? JSON.parse(options.body) : options.body) : undefined,
    };

    // Use Capacitor Native HTTP to bypass CORS and common mobile network blocks.
    const nativeResponse = await CapacitorHttp.request(requestOptions);

    // Wrap native response to mimic standard fetch() response for compatibility.
    return {
        ok: nativeResponse.status >= 200 && nativeResponse.status < 300,
        status: nativeResponse.status,
        json: async () => nativeResponse.data,
        text: async () => (typeof nativeResponse.data === 'string' ? nativeResponse.data : JSON.stringify(nativeResponse.data)),
    };
}

async function attemptRefreshLogin() {
    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) return false;

    const response = await apiFetch('/api/auth/refresh', {
        method: 'POST',
        body: JSON.stringify({ refreshToken }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.success || !data.token) return false;

    localStorage.setItem('auth_token', data.token);
    if (data.refreshToken) localStorage.setItem('refresh_token', data.refreshToken);
    if (data.user) {
        localStorage.setItem('student_roll', data.user.rollNumber);
        localStorage.setItem('student_name', data.user.name);
    }
    return true;
}

async function runBiometricVerification() {
    try {
        const bio = await BiometricAuth.checkBiometry();
        if (bio?.isAvailable) {
            await BiometricAuth.authenticate({
                reason: 'Verify your identity to open your student dashboard',
            });
            return true;
        }
    } catch (e) {
        console.error('Native biometric verification failed:', e);
    }

    // Browser fallback for development.
    const ok = window.confirm('Biometric is only available on device build. Use simulated biometric verification now?');
    return ok;
}

function requireStudentRoll() {
    const studentId = localStorage.getItem('student_roll');
    if (!studentId) {
        alert('Session expired. Please log in again.');
        window.location.href = '../student_login_final/index.html';
        return null;
    }
    return studentId;
}

function setProfileImages(profileImageUrl) {
    if (!profileImageUrl) {
        return;
    }

    const smallAvatar = document.getElementById('hub-profile-avatar-small');
    const largeAvatar = document.getElementById('hub-profile-avatar-large');

    if (smallAvatar) {
        smallAvatar.src = profileImageUrl;
    }
    if (largeAvatar) {
        largeAvatar.src = profileImageUrl;
    }
}

async function loadStudentProfileInfo(rollNumber) {
    if (!rollNumber) {
        return;
    }

    try {
        const response = await apiFetch(`/auth/profile/${encodeURIComponent(rollNumber)}`);
        if (!response.ok) {
            console.warn(`Failed to fetch student profile for ${rollNumber} (HTTP ${response.status})`);
            return;
        }

        const data = await response.json();
        if (data && data.profileImage) {
            setProfileImages(data.profileImage);
        }

        // If we also want the name from backend source of truth,
        // uncomment the following block and adapt as needed:
        // if (data && data.name) {
        //     const hubName = document.getElementById('hub-student-name');
        //     if (hubName) hubName.innerText = data.name;
        // }
    } catch (error) {
        console.error('Error loading profile info:', error);
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    console.log('Smart Attendance App Init');

    // Kick off init early
    initializeBLE();

    // Theme init (persisted)
    const savedTheme = localStorage.getItem('theme_preference') || 'light';
    applyTheme(savedTheme);

    // Add page transition fade-in effect to body
    document.body.classList.add('transition-opacity', 'duration-300', 'opacity-0');

    // Trigger fade in
    setTimeout(() => {
        document.body.classList.remove('opacity-0');
        document.body.classList.add('opacity-100');
    }, 50);

    // Intercept all links to handle native-like transitions
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            // If it's a relative link within the app
            if (href && !href.startsWith('http') && !href.startsWith('#')) {
                // Mark modal-like navigation for query page from profile.
                if (link.dataset.modalNav === 'query') {
                    sessionStorage.setItem('query_modal_nav', '1');
                }
                e.preventDefault();
                // Fade out before navigating
                document.body.classList.remove('opacity-100');
                document.body.classList.add('opacity-0');

                setTimeout(() => {
                    window.location.href = href;
                }, 300); // match transition duration
            }
        });
    });

    // Login screen specific logic
    const loginBtn = document.getElementById('login-btn');
    const bioBtn = document.getElementById('bio-btn');
    const rollInput = document.getElementById('roll-number');
    const pwdInput = document.getElementById('password');

    // Toggle Password Visibility
    const togglePassword = document.getElementById('toggle-password');
    if (togglePassword && pwdInput) {
        togglePassword.addEventListener('click', () => {
            const type = pwdInput.getAttribute('type') === 'password' ? 'text' : 'password';
            pwdInput.setAttribute('type', type);
            togglePassword.innerText = type === 'password' ? 'visibility' : 'visibility_off';
        });
    }

    // Dark mode toggle from profile screen
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const currentTheme = localStorage.getItem('theme_preference') || 'light';
        themeToggle.checked = currentTheme === 'dark';
        themeToggle.addEventListener('change', () => {
            const nextTheme = themeToggle.checked ? 'dark' : 'light';
            localStorage.setItem('theme_preference', nextTheme);
            applyTheme(nextTheme);
        });
    }

    // Protect all non-login pages.
    const isLoginPage = window.location.pathname.includes('student_login_final');
    if (!isLoginPage) {
        const alreadyVerified = sessionStorage.getItem('biometric_verified') === '1';
        if (!alreadyVerified) {
            // Require biometric verification before entering the protected area.
            const biometricOk = await runBiometricVerification();
            if (!biometricOk) {
                localStorage.removeItem('auth_token');
                localStorage.removeItem('refresh_token');
                localStorage.removeItem('student_roll');
                localStorage.removeItem('student_name');
                sessionStorage.removeItem('biometric_verified');
                window.location.href = '../student_login_final/index.html';
                return;
            }

            // If we have a refresh token, use it to get a fresh access token.
            if (localStorage.getItem('refresh_token')) {
                const refreshed = await attemptRefreshLogin();
                if (!refreshed) {
                    sessionStorage.removeItem('biometric_verified');
                    window.location.href = '../student_login_final/index.html';
                    return;
                }
            }

            // If we can't refresh, we still allow if an access token already exists.
            if (!localStorage.getItem('auth_token')) {
                sessionStorage.removeItem('biometric_verified');
                window.location.href = '../student_login_final/index.html';
                return;
            }

            sessionStorage.setItem('biometric_verified', '1');
        }
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', async (e) => {
            e.preventDefault(); // Stop normal navigation

            if (rollInput && rollInput.value === '') {
                alert('Please enter your Student Roll Number');
                return;
            } else if (pwdInput && pwdInput.value === '') {
                alert('Please enter your Password');
                return;
            }

            try {
                loginBtn.innerHTML = 'Authenticating...';

                const response = await apiFetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ rollNumber: rollInput.value, password: pwdInput.value })
                });

                let data = null;
                try {
                    data = await response.json();
                } catch {
                    // If backend returns non-JSON, keep fallback below.
                }

                if (response.ok && data?.success) {
                    // Store token securely
                    localStorage.setItem('auth_token', data.token);
                    if (data.refreshToken) localStorage.setItem('refresh_token', data.refreshToken);
                    if (data.user) {
                        localStorage.setItem('student_roll', data.user.rollNumber);
                        localStorage.setItem('student_name', data.user.name);
                    }
                    // Allow immediate navigation after successful password login.
                    sessionStorage.setItem('biometric_verified', '1');

                    document.body.classList.remove('opacity-100');
                    document.body.classList.add('opacity-0');
                    setTimeout(() => {
                        window.location.href = '../student_dashboard_final/index.html';
                    }, 300);
                } else {
                    const backendMessage = data?.message || data?.error || 'Unknown backend response';
                    alert(`Login failed (HTTP ${response.status}). ${backendMessage}`);
                    loginBtn.innerHTML = 'Sign In';
                }
            } catch (err) {
                console.error(err);
                alert(`Network error while calling ${API_BASE_URL}/api/auth/login\n\n${err?.message || String(err)}`);
                loginBtn.innerHTML = 'Sign In';
            }
        });
    }

    if (bioBtn) {
        bioBtn.addEventListener('click', async () => {
            console.log('Triggering biometric verification...');
            try {
                if (loginBtn) loginBtn.innerHTML = 'Scanning Fingerprint...';

                const biometricOk = await runBiometricVerification();
                if (!biometricOk) {
                    alert('Biometric verification failed.');
                    if (loginBtn) loginBtn.innerHTML = 'Sign In';
                    return;
                }

                const refreshed = await attemptRefreshLogin();
                if (!refreshed) {
                    alert('Please login once with roll number and password to enable biometric sign in.');
                    if (loginBtn) loginBtn.innerHTML = 'Sign In';
                    return;
                }

                sessionStorage.setItem('biometric_verified', '1');

                document.body.classList.remove('opacity-100');
                document.body.classList.add('opacity-0');
                setTimeout(() => {
                    window.location.href = '../student_dashboard_final/index.html';
                }, 300);
            } catch (err) {
                console.error(err);
                alert('Biometric login failed.');
                if (loginBtn) loginBtn.innerHTML = 'Sign In';
            }
        });
    }

    // Global Logout Logic
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('auth_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('student_roll');
            localStorage.removeItem('student_name');
            sessionStorage.removeItem('biometric_verified');

            // Screen transition effect
            document.body.classList.remove('opacity-100');
            document.body.classList.add('opacity-0');

            setTimeout(() => {
                window.location.href = '../student_login_final/index.html';
            }, 300);
        });
    }

    // Dynamic UI Name & Date Hydration
    const authName = localStorage.getItem('student_name');
    const authRoll = localStorage.getItem('student_roll');

    // Always set dashboard date in long English form
    const dashDateEl = document.getElementById('dashboard-date');
    if (dashDateEl) {
        const now = new Date();
        dashDateEl.innerText = now.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        });
    }

    if (authName) {
        // Dashboard
        const dashTitle = document.getElementById('dashboard-greeting');
        if (dashTitle) {
            dashTitle.innerText = `Welcome, ${authName}`;
        }

        // Profile Hub Name & Roll Num
        const hubName = document.getElementById('hub-student-name');
        const hubRoll = document.getElementById('hub-student-roll');
        if (hubName) hubName.innerText = authName;
        if (hubRoll && authRoll) hubRoll.innerText = authRoll;

        // Load updated profile info (including image) from backend.
        if (authRoll) {
            await loadStudentProfileInfo(authRoll);
        }
    }

    // Dynamic Dashboard Hydration
    if (window.location.pathname.includes('student_dashboard_final')) {
        initDashboardView();
    }

    // Dynamic Academics Hydration
    if (window.location.pathname.includes('academics_analytics_final')) {
        initAcademicsView();
    }

    // Dynamic Attendance Hydration
    if (window.location.pathname.includes('smart_attendance_final')) {
        initAttendanceView();
    }

    // Dynamic OD Hydration
    if (window.location.pathname.includes('apply_for_od_final')) {
        initApplyForODView();
    }

    // Dynamic Raise Query
    if (window.location.pathname.includes('raise_a_query_final')) {
        initRaiseAQueryView();
    }

    // Dynamic Career Roadmap
    if (window.location.pathname.includes('career_roadmap_final')) {
        initCareerRoadmapView();
    }

    // Dynamic Campus Events
    if (window.location.pathname.includes('campus_events_final')) {
        initCampusEventsView();
    }

    // Dynamic Syllabus
    if (window.location.pathname.includes('syllabus_final')) {
        initSyllabusView();
    }

    // Optional modal-like entrance when opened from profile CTA.
    if (window.location.pathname.includes('raise_a_query_final')) {
        const shouldUseModalTransition = sessionStorage.getItem('query_modal_nav') === '1';
        if (shouldUseModalTransition) {
            const queryMain = document.getElementById('query-main');
            if (queryMain) {
                queryMain.classList.add('modal-sheet-enter');
                requestAnimationFrame(() => {
                    queryMain.classList.add('modal-sheet-visible');
                });
            }
            sessionStorage.removeItem('query_modal_nav');
        }
    }
});

// Extracted logic for Dashboard
async function initDashboardView() {
    try {
        console.log("Hydrating dashboard from API...");
        const studentId = requireStudentRoll();
        if (!studentId) return;

        const safeFetchJson = async (path) => {
            try {
                const res = await apiFetch(path);
                const data = await res.json().catch(() => null);
                return { ok: res.ok, status: res.status, data };
            } catch (e) {
                return { ok: false, status: 0, data: null, error: e?.message || String(e) };
            }
        };

        // Start all independent requests in parallel for faster load.
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const currentDay = days[new Date().getDay()];

        const [streakRes, eventsRes, lbRes, ttRes] = await Promise.all([
            safeFetchJson(`/api/attendance/streak/${studentId}`),
            safeFetchJson('/api/services/events'),
            safeFetchJson('/api/attendance/leaderboard'),
            currentDay === 'Sunday'
                ? Promise.resolve({ ok: true, status: 200, data: { schedule: [] } })
                : safeFetchJson(`/api/timetable/${currentDay}?rollNumber=${studentId}`),
        ]);

        const tomorrowDate = new Date();
        tomorrowDate.setDate(tomorrowDate.getDate() + 1);
        const tomorrowDay = days[tomorrowDate.getDay()];
        const nextDayRes = await (tomorrowDay === 'Sunday'
            ? Promise.resolve({ ok: true, status: 200, data: { schedule: [] } })
            : safeFetchJson(`/api/timetable/${tomorrowDay}?rollNumber=${studentId}`));

        const streakData = streakRes.data || {};

        const attVal = document.getElementById('dash-attendance-val');
        const attBar = document.getElementById('dash-attendance-bar');
        const streakDays = document.getElementById('dash-streak-days');
        const streakStatus = document.getElementById('dash-streak-status');
        const streakPace = document.getElementById('dash-streak-pace');
        const rewardCards = document.getElementById('dash-reward-cards');
        const streakNodes = document.getElementById('dash-streak-nodes');

        if (attVal) attVal.innerText = typeof streakData.currentAttendance === 'number' ? streakData.currentAttendance : '--';
        if (attBar) attBar.style.width = `${typeof streakData.currentAttendance === 'number' ? streakData.currentAttendance : 0}%`;
        const streakValue = typeof streakData.streak === 'number' ? streakData.streak : null;
        if (streakDays) streakDays.innerText = streakValue != null ? streakValue : '--';

        // Snap‑style streak copy
        if (streakStatus && streakPace) {
            if (!streakValue || streakValue <= 0) {
                streakStatus.innerText = 'Let\'s start!';
                streakPace.innerText = 'No streak yet';
            } else if (streakValue < 3) {
                streakStatus.innerText = 'Just started';
                streakPace.innerText = 'Keep it going';
            } else if (streakValue < 7) {
                streakStatus.innerText = 'On fire!';
                streakPace.innerText = 'Great pace';
            } else {
                streakStatus.innerText = 'Streak legend';
                streakPace.innerText = 'Unstoppable';
            }
        }

        // Streak rewards: motivational milestones like Snap streak progression.
        if (rewardCards) {
            const current = streakValue || 0;
            const milestones = [
                { days: 3, title: 'Spark', icon: 'bolt' },
                { days: 7, title: 'Flame', icon: 'local_fire_department' },
                { days: 14, title: 'Blaze', icon: 'whatshot' },
                { days: 30, title: 'Legend', icon: 'military_tech' },
            ];

            rewardCards.innerHTML = '';
            milestones.forEach((m) => {
                const unlocked = current >= m.days;
                rewardCards.innerHTML += `
                    <div class="rounded-lg p-2 border ${unlocked ? 'bg-primary-container/10 border-primary-container/40' : 'bg-surface-container-low border-surface-container'}">
                        <div class="flex items-center justify-between">
                            <span class="text-[10px] font-bold ${unlocked ? 'text-primary' : 'text-on-surface-variant'}">${m.title}</span>
                            <span class="material-symbols-outlined text-sm ${unlocked ? 'text-primary' : 'text-outline'}">${unlocked ? m.icon : 'lock'}</span>
                        </div>
                        <p class="text-[9px] mt-1 ${unlocked ? 'text-on-surface' : 'text-on-surface-variant'}">${m.days}-day reward ${unlocked ? 'unlocked' : 'locked'}</p>
                    </div>
                `;
            });
        }

        // Generate 7-day Momentum Nodes from API data
        if (streakNodes) {
            streakNodes.innerHTML = '';
            const last7 = Array.isArray(streakData.last7) ? streakData.last7 : [];

            if (last7.length === 0) {
                streakNodes.innerHTML = '<div class="w-full text-center text-xs text-on-surface-variant">No attendance history yet.</div>';
            } else {
                last7.forEach((day, idx) => {
                    const isAttended = !!day.isGood;
                    const dayLabel = day.dayLabel || '--';
                    const bgClass = isAttended ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 ring-2 ring-white scale-110' : 'bg-surface-container-low text-on-surface-variant scale-95 opacity-50';
                    const iconOrDot = isAttended ? '<span class="material-symbols-outlined text-[14px]">check</span>' : '';

                    streakNodes.innerHTML += `
                        <div class="flex flex-col items-center gap-1">
                            <div class="w-8 h-8 rounded-full ${bgClass} flex items-center justify-center transition-all duration-500 delay-${idx * 100}">
                                ${iconOrDot}
                            </div>
                            <span class="text-[9px] font-bold ${isAttended ? 'text-orange-600' : 'text-outline'}">${dayLabel}</span>
                        </div>
                    `;
                });
            }

        }

        // 2. Render Events for Recent Updates
        const eventsData = eventsRes.data || {};
        const updatesContainer = document.getElementById('dash-recent-updates');

        if (updatesContainer && eventsData.onCampus) {
            updatesContainer.innerHTML = ''; // clear mock

            // Map the events to UI blocks
            eventsData.onCampus.forEach((ev, i) => {
                const icon = i % 2 === 0 ? 'campaign' : 'event';
                const bgColors = i % 2 === 0 ? 'bg-primary-container/10 text-primary' : 'bg-tertiary-container text-tertiary';

                updatesContainer.innerHTML += `
                    <div class="bg-surface-container-lowest p-5 rounded-xl flex gap-5 hover:bg-white transition-all shadow-[0_4px_12px_rgba(4,50,76,0.04)]">
                        <div class="w-12 h-12 shrink-0 ${bgColors} rounded-lg flex items-center justify-center">
                            <span class="material-symbols-outlined">${icon}</span>
                        </div>
                        <div>
                            <h4 class="font-bold text-on-surface">${ev.title}</h4>
                            <p class="text-sm text-on-surface-variant mt-1">Join us on ${ev.date}. Don't miss out on campus!</p>
                            <span class="text-[10px] font-bold text-outline uppercase mt-3 block tracking-widest">New</span>
                        </div>
                    </div>
                `;
            });
        }

        // 3. Fetch Leaderboard Dynamic Data
        try {
            const lbData = lbRes.data || {};
            if (lbData.success && lbData.leaderboard) {
                const lbList = document.getElementById('dash-leaderboard-list');
                const lbRank = document.getElementById('dash-leaderboard-rank');
                const lbDays = document.getElementById('dash-leaderboard-personal-days');

                if (lbList) {
                    lbList.innerHTML = '';
                    // Output the top 3 dynamic students
                    const top3 = lbData.leaderboard.slice(0, 3);
                    top3.forEach((user, index) => {
                        lbList.innerHTML += `
                            <div class="flex justify-between items-center text-sm mb-3 last:mb-0 hover:-translate-y-1 transition-transform">
                                <div class="flex items-center gap-2">
                                    <span class="font-bold text-on-surface w-4">${index + 1}</span>
                                    <span class="text-on-surface-variant text-xs">${user.name}</span>
                                </div>
                                <span class="font-bold text-primary text-xs">${user.streak} Days</span>
                            </div>
                        `;
                    });
                }

                // Plot user's personal rank dynamic score
                const myUserIndex = lbData.leaderboard.findIndex(u => u.rollNumber === studentId);
                if (myUserIndex !== -1) {
                    const myUser = lbData.leaderboard[myUserIndex];
                    if (lbRank) lbRank.innerText = `Rank #${myUserIndex + 1}`;
                    if (lbDays) lbDays.innerText = myUser.streak;
                }
            }
        } catch (e) {
            console.error("Leaderboard fetch failed", e);
        }

        // 4. Render today's class from timetable response
        try {
            const ttData = ttRes.data || {};

            const now = new Date();
            const currentMinutes = now.getHours() * 60 + now.getMinutes();
            let activeClass = null;

            if (ttData.schedule && ttData.schedule.length > 0) {
                // Find an active class or the next upcoming one
                for (const slot of ttData.schedule) {
                    const [sH, sM] = slot.startTime.split(':').map(Number);
                    const [eH, eM] = slot.endTime.split(':').map(Number);
                    const startMins = sH * 60 + sM;
                    const endMins = eH * 60 + eM;

                    // Current class
                    if (currentMinutes >= startMins && currentMinutes <= endMins) {
                        activeClass = slot;
                        break;
                    }
                    // Next class
                    if (currentMinutes < startMins && !activeClass) {
                        activeClass = slot;
                    }
                }

                // If no upcoming class (day is over), just show the last class of the day
                if (!activeClass) activeClass = ttData.schedule[ttData.schedule.length - 1];
            }

            const className = document.getElementById('dash-class-name');
            const classRoom = document.getElementById('dash-class-room');
            const classTime = document.getElementById('dash-class-time');

            if (activeClass) {
                const formatTime = (time24) => {
                    let [h, m] = time24.split(':').map(Number);
                    const ampm = h >= 12 ? 'PM' : 'AM';
                    h = h % 12 || 12;
                    return `${h}:${m.toString().padStart(2, '0')} ${ampm}`;
                };

                if (className) className.innerText = activeClass.subject;
                if (classRoom) classRoom.innerText = `Room ${activeClass.room} • ${activeClass.faculty}`;
                if (classTime) classTime.innerText = `${formatTime(activeClass.startTime)} - ${formatTime(activeClass.endTime)}`;
            } else if (currentDay === 'Sunday') {
                if (className) className.innerText = 'No Classes Today';
                if (classRoom) classRoom.innerText = 'Enjoy your weekend!';
                if (classTime) classTime.innerText = '--:--';
            } else if (currentMinutes >= 16 * 60) {
                if (className) className.innerText = 'Running...';
                if (classRoom) classRoom.innerText = 'No scheduled classes after 4:00 PM';
                if (classTime) classTime.innerText = 'Idle';
            } else {
                if (className) className.innerText = 'Running...';
                if (classRoom) classRoom.innerText = 'Waiting for timetable slot';
                if (classTime) classTime.innerText = '--:--';
            }
        } catch (e) {
            console.error("Failed fetching timetable:", e);
        }

        // 5. Tomorrow prep notifications
        try {
            const prepTitle = document.getElementById('dash-nextday-title');
            const prepContainer = document.getElementById('dash-nextday-prep');
            const nextSchedule = nextDayRes?.data?.schedule || [];

            if (prepTitle) {
                prepTitle.innerText = `For ${tomorrowDay}`;
            }
            if (!prepContainer) return;

            const getPrepItemsForSubject = (subject = '') => {
                const s = subject.toLowerCase();
                if (s.includes('lab')) return ['Lab record', 'Observation notebook', 'ID card'];
                if (s.includes('machine learning')) return ['ML notebook', 'Laptop (charged)'];
                if (s.includes('database')) return ['DBMS notebook', 'SQL record'];
                if (s.includes('probability') || s.includes('statistics')) return ['Formula sheet', 'Calculator'];
                if (s.includes('digital logic') || s.includes('dlco')) return ['DLCO notebook', 'Previous class notes'];
                if (s.includes('optimization')) return ['Optimization notes', 'Worked examples'];
                return ['Subject notebook', 'Pen', 'Previous class notes'];
            };

            if (!nextSchedule.length) {
                prepContainer.innerHTML = `
                    <div class="text-xs text-on-surface-variant bg-surface-container-low rounded-lg px-3 py-2">
                        No classes scheduled tomorrow. Enjoy your break.
                    </div>
                `;
            } else {
                const topSlots = nextSchedule.slice(0, 3);
                prepContainer.innerHTML = topSlots.map((slot) => {
                    const items = getPrepItemsForSubject(slot.subject).slice(0, 3);
                    return `
                        <div class="bg-surface-container-low rounded-lg p-3">
                            <div class="flex items-center justify-between mb-1">
                                <span class="text-xs font-bold text-on-surface">${slot.subject}</span>
                                <span class="text-[10px] font-bold text-primary">${slot.startTime} - ${slot.endTime}</span>
                            </div>
                            <p class="text-[10px] text-on-surface-variant">Bring: ${items.join(', ')}</p>
                        </div>
                    `;
                }).join('');
            }
        } catch (e) {
            console.error('Failed rendering next-day preparation:', e);
        }

    } catch (err) {
        console.error("Failed to hydrate dashboard", err);
    }
}

// Extracted logic for Academics & ML Analytics
async function initAcademicsView() {
    try {
        console.log("Hydrating Academics & ML predictions...");
        const studentId = requireStudentRoll();
        if (!studentId) return;

        const safeFetchJson = async (path) => {
            try {
                const res = await apiFetch(path);
                const data = await res.json().catch(() => null);
                return { ok: res.ok, status: res.status, data };
            } catch (e) {
                return { ok: false, status: 0, data: null, error: e?.message || String(e) };
            }
        };

        // Fetch both score + placement concurrently.
        const [scoresRes, placementRes] = await Promise.all([
            safeFetchJson(`/api/academic/scores/${studentId}`),
            safeFetchJson(`/api/academic/placement/${studentId}`),
        ]);

        const scoresData = scoresRes.data || {};

        // Update GPA
        const gpa = document.getElementById('aca-gpa');
        if (gpa && scoresData.cgpa) {
            // Check if it's already a string or convert decimal
            gpa.innerText = typeof scoresData.cgpa === "number" ? scoresData.cgpa.toFixed(2) : scoresData.cgpa;
        }

        // Generate Subject Mastery Grid
        const subjectsContainer = document.getElementById('aca-subjects-container');
        if (subjectsContainer && scoresData.scores) {
            subjectsContainer.innerHTML = '';

            const icons = ['psychology', 'hub', 'database', 'security', 'code', 'memory'];
            const colorClasses = [
                { bg: 'bg-tertiary-container', text: 'text-tertiary', bar: 'bg-gradient-to-r from-primary to-primary-container' },
                { bg: 'bg-secondary-container', text: 'text-secondary', bar: 'bg-gradient-to-r from-secondary to-[#4953ac]' },
                { bg: 'bg-surface-container-high', text: 'text-primary', bar: 'bg-gradient-to-r from-[#577b98] to-primary' },
                { bg: 'bg-orange-100', text: 'text-orange-500', bar: 'bg-orange-500' }
            ];

            scoresData.scores.forEach((subj, idx) => {
                const colors = colorClasses[idx % colorClasses.length];
                const icon = icons[idx % icons.length];
                const mastery = Math.min(100, subj.total); // Cap safely

                subjectsContainer.innerHTML += `
                    <div class="bg-surface-container-lowest p-6 rounded-3xl shadow-[0_4px_12px_rgba(4,50,76,0.04)] hover:-translate-y-1 transition-transform cursor-pointer">
                        <div class="flex justify-between items-start mb-6">
                            <div class="w-12 h-12 rounded-2xl flex items-center justify-center ${colors.bg}">
                                <span class="material-symbols-outlined ${colors.text}" data-icon="${icon}">${icon}</span>
                            </div>
                            <div class="text-right">
                                <span class="block text-2xl font-headline font-bold text-on-surface">${mastery}%</span>
                                <span class="text-[10px] font-label font-bold text-on-surface-variant uppercase tracking-widest">Mastery</span>
                            </div>
                        </div>
                        <h4 class="font-headline font-bold text-lg mb-4 text-on-surface">${subj.subject}</h4>
                        <div class="space-y-3">
                            <div class="flex justify-between text-xs font-medium text-on-surface-variant">
                                <span>Curriculum Progress</span>
                                <span>${mastery}%</span>
                            </div>
                            <div class="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                                <div class="h-full rounded-full ${colors.bar} transition-all duration-1000" style="width: ${mastery}%"></div>
                            </div>
                        </div>
                    </div>
                `;
            });
        }

        // 2. Render ML Placement Details
        const placementData = placementRes.data || {};

        if (placementData.mlAnalysis) {
            const weakness = document.getElementById('aca-ml-weakness');
            const prob = document.getElementById('aca-ml-prob');
            const probBar = document.getElementById('aca-ml-prob-bar');
            const companies = document.getElementById('aca-ml-companies');
            const kgSkill = document.getElementById('aca-kg-skill');

            if (weakness) weakness.innerText = placementData.mlAnalysis.improvementArea;

            if (prob && probBar) {
                prob.innerText = placementData.mlAnalysis.placementProbability;
                // Animate bar using width
                setTimeout(() => {
                    probBar.style.width = placementData.mlAnalysis.placementProbability;
                }, 100);
            }

            if (companies && placementData.mlAnalysis.recommendedCompanies) {
                companies.innerHTML = '';
                placementData.mlAnalysis.recommendedCompanies.forEach(comp => {
                    companies.innerHTML += `
                        <li class="flex items-center gap-3 hover:translate-x-1 transition-transform cursor-default">
                            <div class="w-5 h-5 rounded-full border border-white/30 flex items-center justify-center shadow-[0_0_12px_rgba(255,255,255,0.2)]">
                                <div class="w-2 h-2 bg-white/60 rounded-full animate-pulse"></div>
                            </div>
                            <span class="text-xs font-bold tracking-wider">${comp}</span>
                        </li>
                    `;
                });
            }

            if (kgSkill) {
                kgSkill.innerHTML = `Your <strong class="text-primary">${placementData.mlAnalysis.topSkill}</strong> skills have increased by 14% this week. Keep up the high momentum!`;
            }
        }
    } catch (err) {
        console.error("Failed to hydrate academics", err);
    }
}

// Extracted logic for Attendance based on Real Timetable
async function initAttendanceView() {
    try {
        console.log("Hydrating Attendance View with live Timetable...");

        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const currentDay = days[new Date().getDay()];

        const studentId = requireStudentRoll();
        if (!studentId) return;

        let ttData = { schedule: [] };
        if (currentDay !== 'Sunday') {
            const ttRes = await apiFetch(`/api/timetable/${currentDay}?rollNumber=${studentId}`);
            if (!ttRes.ok) return;
            ttData = await ttRes.json();
        }

        {

            const now = new Date();
            const currentMinutes = now.getHours() * 60 + now.getMinutes();
            let activeClass = null;

            if (ttData.schedule && ttData.schedule.length > 0) {
                for (const slot of ttData.schedule) {
                    const [sH, sM] = slot.startTime.split(':').map(Number);
                    const [eH, eM] = slot.endTime.split(':').map(Number);
                    const startMins = sH * 60 + sM;
                    const endMins = eH * 60 + eM;

                    if (currentMinutes >= startMins && currentMinutes <= endMins) {
                        activeClass = slot;
                        break;
                    } else if (currentMinutes < startMins && !activeClass) {
                        activeClass = slot;
                    }
                }
                if (!activeClass) activeClass = ttData.schedule[ttData.schedule.length - 1];
            }

            const beaconSubj = document.getElementById('attendance-beacon-subject');
            const beaconRoom = document.getElementById('attendance-beacon-room');

            if (activeClass) {
                if (beaconSubj) beaconSubj.innerText = activeClass.subject;
                if (beaconRoom) beaconRoom.innerText = `Room ${activeClass.room} • ${activeClass.faculty}`;
            } else if (currentMinutes >= 16 * 60) {
                if (beaconSubj) beaconSubj.innerText = "Running...";
                if (beaconRoom) beaconRoom.innerText = "No scheduled classes after 4:00 PM.";
            } else {
                if (beaconSubj) beaconSubj.innerText = "No Classes Active";
                if (beaconRoom) beaconRoom.innerText = "Enjoy your break!";
            }

            // ──────────────────────────────────────────────────────────────
            // BLE Beacon attendance (Production Mode)
            // ──────────────────────────────────────────────────────────────

            // Helper functions for Android compatibility
            const getAndroidVersion = async () => {
                try {
                    // Try to get Android version from navigator.userAgent (browser fallback)
                    const userAgent = navigator.userAgent;
                    const androidMatch = userAgent.match(/Android (\d+)/);
                    if (androidMatch) {
                        return parseInt(androidMatch[1]);
                    }

                    // Default to Android 10 (API 29) for compatibility
                    // This covers most modern devices with BLE support
                    console.warn('Could not detect Android version, defaulting to 10');
                    return 10;
                } catch (e) {
                    console.warn('Error detecting Android version, defaulting to 10');
                    return 10;
                }
            };

            const getPermissionRequirement = (androidVersion) => {
                if (androidVersion >= 31) {
                    return 'BLUETOOTH_SCAN + BLUETOOTH_CONNECT required';
                } else if (androidVersion >= 26) {
                    return 'BLUETOOTH + BLUETOOTH_ADMIN + LOCATION required';
                } else if (androidVersion >= 23) {
                    return 'LOCATION permission required for BLE scanning';
                } else {
                    return 'No runtime permissions required';
                }
            };

            // Fetch active beacons from API
            const fetchActiveBeacons = async () => {
                try {
                    const rollNumber = localStorage.getItem('student_roll');
                    // Check if we already have the section from a student object if it exists
                    let section = 'A';
                    const studentData = localStorage.getItem('student_data');
                    if (studentData) {
                        try {
                            const parsed = JSON.parse(studentData);
                            if (parsed.section) section = parsed.section;
                        } catch (e) { }
                    }

                    const response = await apiFetch(`/api/beacons/active?section=${section}`);
                    const data = await response.json();
                    return data.success ? data.data : [];
                } catch (error) {
                    console.error('Error fetching active beacons:', error);
                    return [];
                }
            };

            const toLocalDateKey = (d) => {
                const y = d.getFullYear();
                const m = String(d.getMonth() + 1).padStart(2, '0');
                const day = String(d.getDate()).padStart(2, '0');
                return `${y}-${m}-${day}`;
            };

            const markOnceKey = (uuid) => {
                const dateKey = toLocalDateKey(new Date());
                return `attendance_marked_${studentId}_${uuid}_${dateKey}`;
            };

            const parseIBeaconFromManufacturerData = (dataView) => {
                // iBeacon advertisement format:
                // [0]=0x02 (type), [1]=0x15 (len), [2..17]=UUID (16 bytes),
                // [18..19]=major, [20..21]=minor, [22]=txPower (signed int8)
                try {
                    if (!dataView || typeof dataView.getUint8 !== 'function') return null;
                    if (dataView.byteLength < 23) return null;

                    const type = dataView.getUint8(0);
                    const len = dataView.getUint8(1);

                    // More flexible iBeacon detection
                    if (type !== 0x02 || len !== 0x15) {
                        // Try alternative format - some ESP32 implementations use different headers
                        if (dataView.byteLength >= 21 && dataView.getUint8(0) === 0x02) {
                            // Skip strict length check and try to parse
                        } else {
                            return null;
                        }
                    }

                    const uuidBytes = [];
                    for (let i = 2; i < 18; i++) uuidBytes.push(dataView.getUint8(i));

                    const hex = (arr) => arr.map((b) => b.toString(16).padStart(2, '0')).join('');
                    const uuid =
                        `${hex(uuidBytes.slice(0, 4))}-` +
                        `${hex(uuidBytes.slice(4, 6))}-` +
                        `${hex(uuidBytes.slice(6, 8))}-` +
                        `${hex(uuidBytes.slice(8, 10))}-` +
                        `${hex(uuidBytes.slice(10, 16))}`.toLowerCase();

                    const major = dataView.getUint16(18, false); // big-endian
                    const minor = dataView.getUint16(20, false); // big-endian
                    const txPower = dataView.getInt8(22);

                    return { uuid, major, minor, txPower };
                } catch (error) {
                    console.error('iBeacon parsing error:', error);
                    return null;
                }
            };

            const markAttendanceViaBeacon = async (beacon) => {
                const uuid = beacon?.uuid?.toLowerCase();
                if (!uuid) return;
                const key = markOnceKey(uuid);
                if (localStorage.getItem(key) === '1') return;

                // Mark attendance with beacon validation
                const res = await apiFetch('/api/attendance/mark', {
                    method: 'POST',
                    body: JSON.stringify({
                        beaconUuid: uuid,
                        location: `BEACON_${uuid}`,
                        timestamp: Date.now(),
                        status: 'PRESENT',
                    }),
                });

                const data = await res.json().catch(() => ({}));
                if (res.ok && data.success !== false) {
                    localStorage.setItem(key, '1');
                    if (beaconSubj) beaconSubj.innerText = `✅ Attendance Marked`;
                    if (beaconRoom) {
                        const activeClass = getCurrentClass();
                        if (activeClass) {
                            beaconRoom.innerText = `✅ Marked for ${activeClass.subject} (Room ${activeClass.room})`;
                        } else {
                            beaconRoom.innerText = `✅ Attendance marked successfully!`;
                        }
                    }
                    // Show success in debug as well
                    setBleDebug([
                        `✅ SUCCESS: Attendance marked!`,
                        `UUID: ${uuid}`,
                        `Time: ${new Date().toLocaleTimeString()}`,
                    ]);
                } else {
                    // Handle API errors
                    if (beaconRoom) beaconRoom.innerText = `❌ ${data.error || 'Failed to mark attendance'}`;
                    setBleDebug([
                        `❌ ERROR: ${data.error || 'Failed to mark attendance'}`,
                        `UUID: ${uuid}`,
                    ]);
                }
            };

            const startBeaconScan = async () => {
                const bleDebug = document.getElementById('ble-debug');
                if (bleDebug) bleDebug.style.display = 'none'; // Hide technical logs from students

                const setBleDebug = (lines) => {
                    // Do nothing - keep it silent and background processing
                    console.log('BLE Debug (Hidden):', Array.isArray(lines) ? lines.join('\n') : lines);
                };

                // Check if running on web browser - BLE not available
                if (Capacitor.getPlatform() === 'web') {
                    if (beaconSubj) beaconSubj.innerText = 'Mobile Device Required';
                    if (beaconRoom) beaconRoom.innerText = 'Please run on an Android phone to scan beacons.';
                    return;
                }

                if (beaconSubj) beaconSubj.innerText = 'Searching...';

                // Fetch active beacons for current time and student section
                let activeBeacons = [];
                try {
                    activeBeacons = await fetchActiveBeacons();
                    if (activeBeacons.length === 0) {
                        if (beaconSubj) beaconSubj.innerText = 'No Active Classes';
                        if (beaconRoom) beaconRoom.innerText = 'You have no scheduled classes at this time.';
                        return;
                    }
                } catch (apiErr) {
                    if (beaconRoom) beaconRoom.innerText = 'Failed to connect. Make sure your Wi-Fi is on.';
                    return;
                }

                // Check if user has already marked attendance for today's active classes
                let alreadyMarkedAll = true;
                for (const b of activeBeacons) {
                    const studentId = localStorage.getItem('student_roll');
                    // Same date key logic used when marking
                    const y = new Date().getFullYear();
                    const m = String(new Date().getMonth() + 1).padStart(2, '0');
                    const d = String(new Date().getDate()).padStart(2, '0');
                    const dateKey = `${y}-${m}-${d}`;
                    const key = `attendance_marked_${studentId}_${b.uuid.toLowerCase()}_${dateKey}`;

                    if (localStorage.getItem(key) !== '1') {
                        alreadyMarkedAll = false;
                        break;
                    }
                }

                if (alreadyMarkedAll && activeBeacons.length > 0) {
                    if (beaconSubj) beaconSubj.innerText = 'Attendance Complete';
                    if (beaconRoom) beaconRoom.innerText = 'Your attendance is already marked for today.';
                    return; // Don't even start scanning
                }

                // Extract UUIDs from active beacons (without hyphens)
                const expectedUuidsRaw = activeBeacons.map(b => b.uuid.toLowerCase());
                const expectedUuidsClean = expectedUuidsRaw.map(u => u.replace(/-/g, ''));

                // Pre-calculate reversed UUIDs because ESP32 BLEBeacon library inverses the 16 bytes in memory!
                const reversedUuids = expectedUuidsClean.map(u => {
                    let rev = '';
                    for (let i = u.length - 2; i >= 0; i -= 2) rev += u.substring(i, i + 2);
                    return rev;
                });

                const beaconInfo = activeBeacons.map(b => `${b.classroomBeacon?.subject || b.name} (Room: ${b.classroomBeacon?.room || 'Unknown'})`).join(', ');

                if (beaconSubj) beaconSubj.innerText = `🔍 Auto-Scanning`;
                if (beaconRoom) beaconRoom.innerText = `Looking for: ${beaconInfo}`;

                try {
                    const success = await initializeBLE();
                    if (!success) {
                        if (beaconRoom) beaconRoom.innerText = 'Bluetooth initialization failed. Please restart the app.';
                        return;
                    }

                    const enabled = await BleClient.isEnabled().catch(() => false);
                    if (!enabled) {
                        if (beaconRoom) beaconRoom.innerText = 'Please turn on Bluetooth to mark attendance.';
                        if (Capacitor.getPlatform() === 'android') {
                            await BleClient.requestEnable().catch(() => { });
                        }
                        return;
                    }

                    // Check location for Android < 12
                    const androidVersion = await getAndroidVersion();
                    if (androidVersion < 31) {
                        const locEnabled = await BleClient.isLocationEnabled().catch(() => false);
                        if (!locEnabled) {
                            if (beaconRoom) beaconRoom.innerText = 'Please turn on Location Services (GPS) for Bluetooth to work.';
                            await BleClient.openLocationSettings().catch(() => { });
                            return;
                        }
                    }
                } catch (e) {
                    if (beaconRoom) beaconRoom.innerText = 'Please grant Bluetooth permissions in your settings.';
                    return;
                }

                let scanTimeout;

                try {
                    await BleClient.requestLEScan({ allowDuplicates: true }, async (scanResult) => {
                        try {
                            // GEOFENCING: Verify the beacon is physically close by enforcing RSSI strength
                            const rssi = typeof scanResult.rssi === 'number' ? scanResult.rssi : -100;
                            if (rssi < -85) {
                                return; // Ignoring beacon signal that is too weak/far away
                            }

                            // Extract all broadcasted UUIDs if available in serviceData or uuids array
                            let broadcastedUuids = scanResult.uuids || [];

                            // Check if manufacturer data contains our target UUID strictly
                            let detectedTargetUuid = null;
                            const targetIdx = broadcastedUuids.findIndex(u => expectedUuidsRaw.includes(u.toLowerCase()));
                            if (targetIdx !== -1) {
                                detectedTargetUuid = expectedUuidsRaw[expectedUuidsRaw.indexOf(broadcastedUuids[targetIdx].toLowerCase())];
                            }

                            if (!detectedTargetUuid && scanResult.manufacturerData) {
                                for (const key in scanResult.manufacturerData) {
                                    const dv = scanResult.manufacturerData[key];
                                    if (dv && dv.byteLength > 0) {
                                        let hexStr = '';
                                        for (let i = 0; i < dv.byteLength; i++) {
                                            hexStr += dv.getUint8(i).toString(16).padStart(2, '0');
                                        }

                                        // Strictly check if hex contains either the standard UUID or the ESP32-Reversed UUID
                                        for (let i = 0; i < expectedUuidsClean.length; i++) {
                                            if (hexStr.includes(expectedUuidsClean[i]) || hexStr.includes(reversedUuids[i])) {
                                                detectedTargetUuid = expectedUuidsRaw[i];
                                                break;
                                            }
                                        }
                                    }
                                    if (detectedTargetUuid) break;
                                }
                            }

                            if (detectedTargetUuid) {
                                if (beaconRoom) beaconRoom.innerText = `🎯 Connected! Saving attendance...`;

                                // Trigger attendance marking
                                await markAttendanceViaBeacon({ uuid: detectedTargetUuid });

                                // Stop scanning to save battery
                                await BleClient.stopLEScan().catch(() => { });
                                if (scanTimeout) clearTimeout(scanTimeout);
                            }
                        } catch (e) {
                            console.error('Scan process error:', e);
                        }
                    });

                    // Set a timeout to stop scanning after 2 minutes if no beacon found
                    scanTimeout = setTimeout(async () => {
                        try {
                            await BleClient.stopLEScan().catch(() => { });
                            if (beaconRoom && !beaconRoom.innerText.includes('✅')) {
                                if (beaconSubj) beaconSubj.innerText = 'Scan Completed';
                                beaconRoom.innerText = 'No class beacon detected nearby. Make sure you are in the classroom.';
                            }
                        } catch (e) { }
                    }, 120000); // 2 minutes

                } catch (scanError) {
                    if (beaconRoom) beaconRoom.innerText = 'Failed to start scanning. Please restart app.';
                }
            };

            // Kick off scan in parallel with attendance hydration.
            startBeaconScan();

            // Populate Recent Records dynamically
            const recentContainer = document.getElementById('attendance-recent-records');
            if (recentContainer && ttData.schedule) {
                recentContainer.innerHTML = '';

                if (ttData.schedule.length === 0) {
                    recentContainer.innerHTML = `<div class="bg-white p-4 rounded-xl text-center text-sm text-on-surface-variant shadow-sm border border-outline-variant/5">No records for today.</div>`;
                }

                const icons = ['terminal', 'architecture', 'psychology', 'database', 'hub'];

                ttData.schedule.forEach((slot, idx) => {
                    const icon = icons[idx % icons.length];
                    const [sH, sM] = slot.startTime.split(':').map(Number);
                    const isPast = currentMinutes > (sH * 60 + sM);

                    const statusText = isPast ? 'Present' : 'Upcoming';
                    const statusColors = isPast ? 'bg-primary-container/15 text-primary' : 'bg-surface-container-highest text-on-surface-variant';

                    const formatTime = (time24) => {
                        let [h, m] = time24.split(':').map(Number);
                        const ampm = h >= 12 ? 'PM' : 'AM';
                        h = h % 12 || 12;
                        return `${h}:${m.toString().padStart(2, '0')} ${ampm}`;
                    };

                    recentContainer.innerHTML += `
                        <div class="bg-white p-4 rounded-xl flex items-center justify-between shadow-sm border border-outline-variant/5">
                            <div class="flex items-center gap-4">
                                <div class="w-12 h-12 bg-surface-container-low rounded-lg flex items-center justify-center">
                                    <span class="material-symbols-outlined text-primary">${icon}</span>
                                </div>
                                <div class="max-w-[140px]">
                                    <p class="font-bold text-sm whitespace-nowrap overflow-hidden text-ellipsis">${slot.subject}</p>
                                    <p class="text-xs text-on-surface-variant">Today, ${formatTime(slot.startTime)}</p>
                                </div>
                            </div>
                            <span class="${statusColors} text-[10px] font-bold font-label uppercase px-3 py-1 rounded-full tracking-wider">${statusText}</span>
                        </div>
                    `;
                });
            }
        }
    } catch (err) {
        console.error("Failed to hydrate attendance view", err);
    }
}

// Extracted logic for Apply for OD Application
async function initApplyForODView() {
    const studentId = requireStudentRoll();
    if (!studentId) return;

    const recentList = document.getElementById('od-recent-applications');
    if (recentList) {
        try {
            const res = await apiFetch(`/api/services/od-request/${studentId}`);
            const data = await res.json();
            if (data.success && data.history.length > 0) {
                recentList.innerHTML = data.history.map(item => `
                    <div class="bg-surface-container-low rounded-2xl p-4 flex items-center justify-between group shadow-sm mb-3">
                        <div class="flex items-center gap-4 w-full">
                            <div class="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm shrink-0 ${item.status === 'PENDING' ? 'bg-surface-container-lowest text-primary' : (item.status === 'APPROVED' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600')}">
                                <span class="material-symbols-outlined">${item.status === 'PENDING' ? 'hourglass_empty' : (item.status === 'APPROVED' ? 'check_circle' : 'cancel')}</span>
                            </div>
                            <div class="flex-1 overflow-hidden pr-2">
                                <h4 class="font-headline font-bold text-sm text-on-surface whitespace-nowrap overflow-hidden text-ellipsis">${item.reason}</h4>
                                <div class="flex items-center gap-2 mt-1">
                                    <span class="text-[10px] font-medium text-on-surface-variant">${item.startDate}</span>
                                    <span class="text-[10px] font-bold ${item.status === 'PENDING' ? 'text-primary' : (item.status === 'APPROVED' ? 'text-green-600' : 'text-error')}">${item.status}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('');
            } else {
                recentList.innerHTML = '<div class="text-center p-6 text-sm font-medium text-on-surface-variant opacity-70">No recent applications found.</div>';
            }
        } catch (e) {
            recentList.innerHTML = '<div class="text-center p-6 text-sm text-error">Failed to load history.</div>';
        }
    }

    const form = document.getElementById('od-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const txt = document.getElementById('od-submit-text');
            const eventName = document.getElementById('od-event-name').value;
            const eventDate = document.getElementById('od-date').value;
            const duration = document.getElementById('od-duration').value;
            const reason = document.getElementById('od-reason').value;

            txt.innerText = 'Submitting...';
            try {
                const res = await apiFetch('/api/services/od-request', {
                    method: 'POST',
                    body: JSON.stringify({
                        dates: eventDate,
                        reason: `Duration: ${duration}. ${reason}`,
                        eventDetails: eventName
                    })
                });
                const data = await res.json();
                if (data.success) {
                    alert('OD Request Submitted successfully!');
                    form.reset();
                    txt.innerText = 'Submit Application';

                    const recentList = document.getElementById('od-recent-applications');
                    if (recentList) {
                        recentList.innerHTML = `
                            <div class="bg-surface-container-low rounded-2xl p-4 flex items-center justify-between group">
                                <div class="flex items-center gap-4">
                                    <div class="w-12 h-12 rounded-xl bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm"><span class="material-symbols-outlined">hourglass_empty</span></div>
                                    <div>
                                        <h4 class="font-headline font-bold text-sm text-on-surface">${eventName}</h4>
                                        <div class="flex items-center gap-2 mt-1">
                                            <span class="text-[10px] font-medium text-on-surface-variant">${eventDate}</span>
                                            <span class="text-[10px] font-bold text-primary">Pending Review</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ` + recentList.innerHTML.replace('Loading history...', '');
                    }
                }
            } catch (err) {
                console.error(err);
                alert('Server error.');
                txt.innerText = 'Submit Application';
            }
        });
    }
}

// Extracted logic for Raising a Query
async function initRaiseAQueryView() {
    const studentId = requireStudentRoll();
    if (!studentId) return;

    const list = document.getElementById('query-recent-list');
    if (list) {
        try {
            const res = await apiFetch(`/api/services/query/${studentId}`);
            const data = await res.json();
            if (data.success && data.tickets.length > 0) {
                list.innerHTML = data.tickets.map(ticket => `
                    <div class="bg-surface-container-lowest rounded-3xl p-5 shadow-[0_4px_12px_rgba(4,50,76,0.02)] flex gap-4 items-start mb-4">
                        <div class="w-12 h-12 rounded-2xl bg-surface-container-highest flex items-center justify-center flex-shrink-0">
                            <span class="material-symbols-outlined text-primary">${ticket.status === 'PENDING' ? 'pending' : (ticket.status === 'APPROVED' ? 'check_circle' : 'cancel')}</span>
                        </div>
                        <div class="flex-1">
                            <div class="flex justify-between items-start mb-1">
                                <h4 class="font-bold font-headline text-on-surface">${ticket.department}</h4>
                                <span class="text-[10px] font-bold px-2 py-1 rounded-md bg-[#e7f2ff] text-primary uppercase">${ticket.status}</span>
                            </div>
                            <p class="text-sm text-on-surface-variant opacity-70 mb-3">${ticket.description.substring(0, 50)}...</p>
                        </div>
                    </div>
                `).join('');
            } else {
                list.innerHTML = '<div class="text-center p-6 text-sm font-medium text-on-surface-variant opacity-70">No recent tickets found.</div>';
            }
        } catch (e) {
            list.innerHTML = '<div class="text-center p-6 text-sm text-error">Failed to load tickets.</div>';
        }
    }

    const form = document.getElementById('query-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const txt = document.getElementById('query-submit-text');
            const dept = document.getElementById('query-department').value;
            const question = document.getElementById('query-question').value;

            txt.innerText = 'Submitting...';
            try {
                const res = await apiFetch('/api/services/query', {
                    method: 'POST',
                    body: JSON.stringify({
                        department: dept,
                        question: question
                    })
                });
                const data = await res.json();
                if (data.success) {
                    alert('Query Submitted successfully!');
                    form.reset();
                    txt.innerText = 'Submit Query';

                    const list = document.getElementById('query-recent-list');
                    if (list) {
                        list.innerHTML = `
                            <div class="bg-surface-container-lowest rounded-3xl p-5 shadow-[0_4px_12px_rgba(4,50,76,0.02)] flex gap-4 items-start mb-4">
                                <div class="w-12 h-12 rounded-2xl bg-surface-container-highest flex items-center justify-center flex-shrink-0"><span class="material-symbols-outlined text-primary">pending</span></div>
                                <div class="flex-1">
                                    <div class="flex justify-between items-start mb-1">
                                        <h4 class="font-bold font-headline text-on-surface">${dept}</h4>
                                        <span class="text-[10px] font-bold px-2 py-1 rounded-md bg-[#e7f2ff] text-primary uppercase">Open</span>
                                    </div>
                                    <p class="text-sm text-on-surface-variant opacity-70 mb-3">${question.substring(0, 50)}...</p>
                                </div>
                            </div>
                        `;
                    }
                }
            } catch (err) {
                console.error(err);
                txt.innerText = 'Submit Query';
            }
        });
    }
}

// Extracted logic for Career Roadmap View
async function initCareerRoadmapView() {
    try {
        const studentId = requireStudentRoll();
        if (!studentId) return;
        const placementRes = await apiFetch(`/api/academic/placement/${studentId}`);
        const placementData = await placementRes.json();

        if (placementData.mlAnalysis) {
            const roleEl = document.getElementById('roadmap-target-role');
            const improvementEl = document.getElementById('roadmap-improvement-area');
            const skillEl = document.getElementById('roadmap-top-skill');
            const companyEl = document.getElementById('roadmap-dream-company');

            if (roleEl && placementData.mlAnalysis.recommendedCompanies) roleEl.innerText = placementData.mlAnalysis.recommendedCompanies[0] + ' Engineer';
            if (improvementEl) improvementEl.innerText = 'Focusing on: ' + placementData.mlAnalysis.improvementArea;
            if (skillEl) skillEl.innerText = 'Master ' + placementData.mlAnalysis.topSkill;
            if (companyEl && placementData.mlAnalysis.recommendedCompanies) companyEl.innerText = placementData.mlAnalysis.recommendedCompanies.join(', ');
        }
    } catch (err) {
        console.error(err);
    }
}

// Extracted logic for Campus Events View
async function initCampusEventsView() {
    try {
        const eventsRes = await apiFetch('/api/services/events', { method: 'GET' });
        const eventsData = await eventsRes.json();
        const grid = document.getElementById('events-grid');

        if (grid && (eventsData.onCampus || eventsData.offCampus)) {
            grid.innerHTML = '';
            const allEvents = [...(eventsData.onCampus || []), ...(eventsData.offCampus || [])];

            allEvents.forEach((ev, i) => {
                const icon = ev.type === 'onCampus' ? 'school' : 'public';
                const tagColor = ev.type === 'onCampus' ? 'bg-primary-container/10 text-primary' : 'bg-tertiary-container text-tertiary';
                const tagLabel = ev.type === 'onCampus' ? 'On Campus' : 'Off Campus';

                grid.innerHTML += `
                    <div class="md:col-span-6 group overflow-hidden rounded-2xl bg-surface-container-lowest shadow-[0_4px_12px_rgba(4,50,76,0.04)] flex flex-col p-6 hover:-translate-y-1 transition-transform cursor-pointer">
                        <div class="flex items-center gap-2 mb-3">
                            <span class="${tagColor} px-2 py-0.5 rounded text-[9px] font-bold uppercase">${tagLabel}</span>
                            <span class="text-on-surface-variant font-label text-[10px] font-medium uppercase tracking-tighter">${ev.date}</span>
                        </div>
                        <h3 class="text-xl font-bold text-on-surface font-headline mb-4 leading-tight">${ev.title}</h3>
                        <p class="text-sm text-on-surface-variant mb-4">${ev.location}</p>
                        <div class="mt-auto">
                            <button class="w-full py-2 bg-surface-container-high text-primary rounded-full font-bold text-sm hover:bg-surface-container-highest transition-colors active:scale-95 flex items-center justify-center gap-2">
                                <span class="material-symbols-outlined text-sm">how_to_reg</span> Register
                            </button>
                        </div>
                    </div>
                `;
            });

            if (allEvents.length === 0) {
                grid.innerHTML = '<div class="col-span-12 p-10 text-center font-bold text-on-surface-variant">No Upcoming Events right now. Check back later!</div>';
            }
        }
    } catch (err) {
        console.error(err);
    }
}

async function initSyllabusView() {
    try {
        console.log("Hydrating Syllabus Progress...");
        const container = document.getElementById('syllabus-container');
        const overallPercent = document.getElementById('overall-percent');
        const overallBar = document.getElementById('overall-progress-bar');
        const summary = document.getElementById('progress-summary');

        if (!container) return;

        const res = await apiFetch('/api/syllabus');
        const json = await res.json();
        
        // Fallback demo data if API fails or is empty
        const syllabusData = (json.success && json.data && json.data.length > 0) ? json.data : [
            { id: '1', subject: 'Data Structures', subjectCode: '24CS201T', unit: 'Unit 1: Linked Lists', topics: 'Singly, Doubly, Circular', status: 'COMPLETED' },
            { id: '2', subject: 'Chemistry', subjectCode: '24BC201T', unit: 'Unit 1: Atomic Structure', topics: 'Quantum Numbers, Orbitals', status: 'IN_PROGRESS' },
            { id: '3', subject: 'Differential Equations', subjectCode: '24BM201T', unit: 'Unit 1: First Order', topics: 'Linear, Bernoulli', status: 'PENDING' }
        ];

        container.innerHTML = '';
        
        let completed = 0;
        syllabusData.forEach(item => {
            if (item.status === 'COMPLETED') completed++;
            
            const statusIcon = item.status === 'COMPLETED' ? 'check_circle' : (item.status === 'IN_PROGRESS' ? 'shutter_speed' : 'hourglass_empty');
            const statusClass = item.status === 'COMPLETED' ? 'text-emerald-500' : (item.status === 'IN_PROGRESS' ? 'text-amber-500' : 'text-slate-400');
            const bgClass = item.status === 'COMPLETED' ? 'bg-emerald-500/5' : (item.status === 'IN_PROGRESS' ? 'bg-amber-500/5' : 'bg-slate-500/5');

            container.innerHTML += `
                <div class="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-low flex gap-4 hover:shadow-md transition-all">
                    <div class="w-12 h-12 rounded-lg ${bgClass} flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined ${statusClass}">${statusIcon}</span>
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-start">
                            <div class="flex items-center gap-2">
                                <span class="text-[8px] font-black bg-primary/10 text-primary px-1.5 py-0.5 rounded">${item.subjectCode || 'GEN'}</span>
                                <h4 class="font-bold text-on-surface text-sm truncate max-w-[150px]">${item.unit}</h4>
                            </div>
                            <span class="text-[9px] font-black uppercase tracking-widest ${statusClass}">${item.status.replace('_', ' ')}</span>
                        </div>
                        <p class="text-[11px] text-on-surface-variant font-medium mt-1">${item.subject}</p>
                        <p class="text-[10px] text-outline mt-2 italic line-clamp-1">${item.topics}</p>
                    </div>
                </div>
            `;
        });

        const numTotal = syllabusData.length || 1;
        const percent = Math.round((completed / numTotal) * 100);
        if (overallPercent) overallPercent.innerText = `${percent}%`;
        if (overallBar) overallBar.style.width = `${percent}%`;
        if (summary) {
            summary.innerText = `You have completed ${completed} out of ${syllabusData.length} units in the current semester curriculum.`;
        }

    } catch (err) {
        console.error("Failed to hydrate syllabus", err);
    }
}
