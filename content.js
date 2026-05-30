let lastLessonCount = 0;
let debounceTimer = null;

// 1. Function to calculate the total time AND valid lecture count
function calculateCourseStats() {
    // Target the outermost wrapper for each lesson
    const allLessonWrappers = Array.from(document.querySelectorAll('div[class*="LessonWrapper"]'));

    // PERFORMANCE FIX: Filter out any lesson inside the "Resume" block
    const lessonWrappers = allLessonWrappers.filter(wrapper => {
        const resumeEl = document.getElementById('Resume');
        // If the #Resume element exists and its parent container holds this lesson, skip it entirely
        if (resumeEl && resumeEl.parentElement.contains(wrapper)) {
            return false;
        }
        return true;
    });

    // Only recalculate if the number of valid loaded lessons actually changed
    if (lessonWrappers.length === lastLessonCount) return null;
    lastLessonCount = lessonWrappers.length;

    let totalMinutes = 0;
    let validLectureCount = 0;

    lessonWrappers.forEach(wrapper => {
        const fullLessonText = wrapper.innerText.toLowerCase();

        // HARD SKIP: If the lesson block contains "cancel" anywhere, drop it completely.
        if (fullLessonText.includes('cancel')) {
            return;
        }

        // Now find the specific text element inside this valid wrapper to extract the time
        const infoTextEl = wrapper.querySelector('p[class*="CourseInfo"]');
        if (!infoTextEl) return;

        const infoText = infoTextEl.innerText;
        let hours = 0, minutes = 0;
        let hasTimeInfo = false;

        const hMatch = infoText.match(/(\d+)\s*h/i);
        if (hMatch) {
            hours = parseInt(hMatch[1], 10);
            hasTimeInfo = true;
        }

        const mMatch = infoText.match(/(\d+)\s*m/i);
        if (mMatch) {
            minutes = parseInt(mMatch[1], 10);
            hasTimeInfo = true;
        }

        // Increment count and time if it's a valid, un-cancelled lecture
        if (infoText.includes('lesson') || hasTimeInfo) {
            validLectureCount++;
            totalMinutes += (hours * 60) + minutes;
        }
    });

    const finalHours = Math.floor(totalMinutes / 60);
    const finalMinutes = totalMinutes % 60;

    return {
        timeString: `${finalHours}h ${finalMinutes}m`,
        lectureCount: validLectureCount
    };
}

// 2. Function to update both badges
function updateStatsBadges() {
    const stats = calculateCourseStats();

    // If calculateCourseStats returned null (meaning no new lessons loaded), stop here.
    if (!stats) return;

    // Target the container that holds the Left header info (Title, Educator, etc.)
    const leftContent = document.querySelector('div[class*="HeaderContentLeft"]');
    if (!leftContent) return;

    const headerFlexContainer = leftContent.parentElement;
    let statsContainer = document.getElementById('ua-stats-container');

    // Build the master wrapper for the badges
    if (!statsContainer) {
        statsContainer = document.createElement('div');
        statsContainer.id = 'ua-stats-container';

        // Column layout forces the badges to stack and match widths perfectly
        statsContainer.style.display = 'flex';
        statsContainer.style.flexDirection = 'column';
        statsContainer.style.gap = '8px';
        statsContainer.style.alignItems = 'stretch';
        statsContainer.style.marginTop = '4px';

        headerFlexContainer.style.display = 'flex';
        headerFlexContainer.style.justifyContent = 'space-between';
        headerFlexContainer.style.alignItems = 'flex-start';
        headerFlexContainer.style.width = '100%';

        headerFlexContainer.appendChild(statsContainer);
    }

    // Helper function that now accepts specific color themes
    function createBadge(id, theme) {
        let badge = document.getElementById(id);
        if (!badge) {
            badge = document.createElement('div');
            badge.id = id;
            badge.style.display = 'flex';
            badge.style.alignItems = 'center';
            badge.style.gap = '8px';
            badge.style.backgroundColor = theme.bg;
            badge.style.border = theme.border;
            badge.style.borderRadius = '8px';
            badge.style.padding = '8px 14px';
            badge.style.fontSize = '14px';
            badge.style.fontWeight = '600';
            badge.style.letterSpacing = '0.3px';
            badge.style.boxShadow = theme.shadow;
            badge.style.boxSizing = 'border-box';

            statsContainer.appendChild(badge);
        }
        return badge;
    }

    // --- LECTURE COUNT BADGE (Top Position, Blue Theme) ---
    const lectureTheme = {
        hex: '#2D81F7', // Unacademy Native Blue
        bg: 'rgba(45, 129, 247, 0.1)',
        border: '1px solid rgba(45, 129, 247, 0.3)',
        shadow: '0 4px 12px rgba(45, 129, 247, 0.05)'
    };

    const lectureBadge = createBadge('ua-lecture-badge', lectureTheme);
    lectureBadge.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${lectureTheme.hex}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
        </svg>
        <span style="color: var(--color-text-primary, #ffffff); white-space: nowrap;">
            Lecture Count: <span style="color: ${lectureTheme.hex}; margin-left: 4px;">${stats.lectureCount}</span>
        </span>
    `;

    // --- COURSE DURATION BADGE (Bottom Position, Original Green Theme) ---
    const durationTheme = {
        hex: '#08bd80', // Original Green
        bg: 'rgba(8, 189, 128, 0.1)',
        border: '1px solid rgba(8, 189, 128, 0.3)',
        shadow: '0 4px 12px rgba(8, 189, 128, 0.05)'
    };

    const timeBadge = createBadge('ua-time-badge', durationTheme);
    timeBadge.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${durationTheme.hex}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
        <span style="color: var(--color-text-primary, #ffffff); white-space: nowrap;">
            Course Duration: <span style="color: ${durationTheme.hex}; margin-left: 4px;">${stats.timeString}</span>
        </span>
    `;
}

// 3. Optimized Observer
const observer = new MutationObserver(() => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        updateStatsBadges();
    }, 1000);
});

// 4. Start the script safely
setTimeout(() => {
    updateStatsBadges();
    observer.observe(document.body, { childList: true, subtree: true });
}, 2500);
