// script.js
document.addEventListener('DOMContentLoaded', () => {
  // ---------- FORMSPREE CONFIG (YOUR FORM ID) ----------
  const FORMSPREE_ID = 'mkoevljd';

  // ---------- SCHEDULE DEFINITION ----------
  const schedule = [
    { start: "5:30", end: "5:35", title: "Wake Up", desc: "No phone. Water first.", note: "Drink water immediately." },
    { start: "5:35", end: "6:35", title: "Exercise", desc: "Stretch, walk/jog, pushups, squats, yoga", note: "Week 1-2 base. Build reps." },
    { start: "6:35", end: "7:05", title: "Shower + Hygiene", desc: "Shower, brush, clean clothes. Represent yourself.", note: "Non-negotiable." },
    { start: "7:05", end: "7:20", title: "Breakfast", desc: "Sit down. No phone.", note: "Eat properly." },
    { start: "7:20", end: "8:00", title: "Finance Study", desc: "Econ/Accounts/Biz Math / Rich Dad", note: "Fresh mind power hour." },
    { start: "8:00", end: "10:15", title: "School Practical", desc: "With 15 min buffer.", note: "Stay focused." },
    { start: "10:15", end: "10:45", title: "Rest + Snack", desc: "No phone first 10 min.", note: "Breathe and eat." },
    { start: "10:45", end: "12:15", title: "Web Development", desc: "Fiverr / demo sites / outreach", note: "Income skill builder." },
    { start: "12:15", end: "13:15", title: "Lunch + Rest", desc: "Eat properly. Max 20 min nap.", note: "Mandatory break." },
    { start: "13:15", end: "14:15", title: "Self Learning", desc: "Film / Finance / Geopolitics / Biz", note: "Builds future mind." },
    { start: "14:15", end: "16:00", title: "Free Time", desc: "Walk, think, rest, music.", note: "Brain processing time." },
    { start: "16:00", end: "18:00", title: "School Duty", desc: "Mon-Fri. Sat free/extra.", note: "Weekday responsibility." },
    { start: "18:00", end: "18:45", title: "Content Session", desc: "Edit video / ideas / engage", note: "@sanskar.talk & @sanskar.singh010" },
    { start: "19:00", end: "20:00", title: "Family Time", desc: "Phone down. Be present.", note: "Keeps you human." },
    { start: "20:00", end: "20:20", title: "Journal", desc: "Learned, win, 3 tasks tomorrow.", note: "Reflection ritual." },
    { start: "20:20", end: "21:00", title: "Wind Down", desc: "Light reading, prep clothes.", note: "No social media." },
    { start: "21:00", end: "5:30", title: "Sleep", desc: "Non-negotiable. Consolidate.", note: "Brain & body growth." }
  ];

  // DOM elements
  const liveClockEl = document.getElementById('liveClock');
  const blockTitleEl = document.getElementById('blockTitle');
  const blockTimeRangeEl = document.getElementById('blockTimeRange');
  const blockNoteEl = document.getElementById('blockNote');
  const progressCircle = document.getElementById('progressCircle');
  const ringTimeLeft = document.getElementById('ringTimeLeft');
  const timelineGrid = document.getElementById('timelineGrid');
  const learnedInput = document.getElementById('learnedInput');
  const winInput = document.getElementById('winInput');
  const tomorrowTasks = document.getElementById('tomorrowTasks');
  const saveJournalBtn = document.getElementById('saveJournalBtn');
  const journalFeedback = document.getElementById('journalFeedback');

  const circumference = 2 * Math.PI * 45;

  // ---------- HELPER: parse time "HH:MM" to minutes ----------
  function timeToMinutes(timeStr) {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  }

  // ---------- FIND CURRENT BLOCK INDEX ----------
  function getCurrentBlockIndex(currentMin) {
    if (currentMin >= 1260 || currentMin < 330) {
      return schedule.length - 1;
    }
    for (let i = 0; i < schedule.length - 1; i++) {
      const startMin = timeToMinutes(schedule[i].start);
      const endMin = timeToMinutes(schedule[i].end);
      if (currentMin >= startMin && currentMin < endMin) {
        return i;
      }
    }
    return 0;
  }

  // ---------- UPDATE UI BASED ON CURRENT TIME ----------
  function updateDashboard() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    liveClockEl.textContent = `${hours}:${minutes}:${seconds}`;

    const currentMin = timeToMinutes(`${hours}:${minutes}`);
    const blockIndex = getCurrentBlockIndex(currentMin);
    const currentBlock = schedule[blockIndex];

    blockTitleEl.textContent = currentBlock.title;
    blockTimeRangeEl.textContent = `${currentBlock.start} - ${currentBlock.end}`;
    blockNoteEl.textContent = currentBlock.note || '';

    let progressPercent = 0;
    let timeLeftMinutes = 0;
    const startMin = timeToMinutes(currentBlock.start);
    const endMin = timeToMinutes(currentBlock.end);

    if (blockIndex === schedule.length - 1) {
      let totalSleepMin = (24 * 60 - 1260) + 330;
      let elapsedSinceSleepStart;
      if (currentMin >= 1260) {
        elapsedSinceSleepStart = currentMin - 1260;
      } else {
        elapsedSinceSleepStart = (currentMin + 24 * 60) - 1260;
      }
      progressPercent = Math.min(100, (elapsedSinceSleepStart / totalSleepMin) * 100);
      timeLeftMinutes = Math.max(0, totalSleepMin - elapsedSinceSleepStart);
    } else {
      const totalBlockMin = endMin - startMin;
      const elapsed = currentMin - startMin;
      progressPercent = Math.min(100, (elapsed / totalBlockMin) * 100);
      timeLeftMinutes = Math.max(0, totalBlockMin - elapsed);
    }

    const dashOffset = circumference - (progressPercent / 100) * circumference;
    progressCircle.setAttribute('stroke-dashoffset', dashOffset);

    if (timeLeftMinutes >= 60) {
      const hrs = Math.floor(timeLeftMinutes / 60);
      const mins = timeLeftMinutes % 60;
      ringTimeLeft.textContent = `${hrs}h${mins}m`;
    } else {
      ringTimeLeft.textContent = `${timeLeftMinutes}m`;
    }

    renderTimeline(blockIndex);
  }

  // ---------- RENDER TIMELINE CARDS ----------
  function renderTimeline(activeIndex) {
    if (!timelineGrid) return;
    timelineGrid.innerHTML = '';
    schedule.forEach((block, idx) => {
      const card = document.createElement('div');
      card.className = `block-card ${idx === activeIndex ? 'active-block' : ''}`;
      card.innerHTML = `
        <span class="card-time">${block.start} – ${block.end}</span>
        <span class="card-title">${block.title}</span>
        <span class="card-desc">${block.desc}</span>
      `;
      card.addEventListener('click', () => {
        blockTitleEl.textContent = block.title;
        blockTimeRangeEl.textContent = `${block.start} - ${block.end}`;
        blockNoteEl.textContent = block.note || '';
        const allCards = document.querySelectorAll('.block-card');
        allCards.forEach(c => c.classList.remove('active-block'));
        card.classList.add('active-block');
      });
      timelineGrid.appendChild(card);
    });
  }

  // ---------- SAVE JOURNAL VIA FORMSPREE ----------
  async function saveJournalEntry() {
    const learned = learnedInput.value.trim();
    const win = winInput.value.trim();
    const tasks = tomorrowTasks.value.trim();

    if (!learned && !win && !tasks) {
      journalFeedback.textContent = 'Write at least one reflection.';
      journalFeedback.style.color = '#c97b6b';
      return;
    }

    saveJournalBtn.disabled = true;
    saveJournalBtn.textContent = 'Saving...';
    journalFeedback.textContent = '⏳ Sending to Formspree...';
    journalFeedback.style.color = '#d4a373';

    const now = new Date();
    const dateStr = now.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const timeStr = now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });

    const formData = new FormData();
    formData.append('date', dateStr);
    formData.append('time', timeStr);
    formData.append('learned', learned);
    formData.append('win', win);
    formData.append('tasks', tasks);
    formData.append('name', 'Sanskar');

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        const existing = JSON.parse(localStorage.getItem('sanskar_journal_backup') || '[]');
        existing.push({ date: dateStr, time: timeStr, learned, win, tasks });
        localStorage.setItem('sanskar_journal_backup', JSON.stringify(existing));

        journalFeedback.textContent = '✓ Journal saved! Check your email.';
        journalFeedback.style.color = '#7c9a6e';
        learnedInput.value = '';
        winInput.value = '';
        tomorrowTasks.value = '';
      } else {
        throw new Error('Formspree error');
      }
    } catch (error) {
      const existing = JSON.parse(localStorage.getItem('sanskar_journal_backup') || '[]');
      existing.push({ date: dateStr, time: timeStr, learned, win, tasks });
      localStorage.setItem('sanskar_journal_backup', JSON.stringify(existing));

      journalFeedback.textContent = '⚠ Offline — saved locally. Will sync later.';
      journalFeedback.style.color = '#d4a373';
      learnedInput.value = '';
      winInput.value = '';
      tomorrowTasks.value = '';
    }

    saveJournalBtn.disabled = false;
    saveJournalBtn.textContent = 'Save reflection';

    setTimeout(() => {
      journalFeedback.textContent = '';
    }, 4000);
  }

  saveJournalBtn.addEventListener('click', saveJournalEntry);

  // ---------- INITIAL RENDER & INTERVAL ----------
  updateDashboard();
  setInterval(updateDashboard, 1000);

  function loadLastJournalPreview() {
    const entries = JSON.parse(localStorage.getItem('sanskar_journal_backup') || '[]');
    if (entries.length > 0) {
      const last = entries[entries.length - 1];
      if (!learnedInput.value) learnedInput.placeholder = `Last: ${last.learned || '...'}`;
      if (!winInput.value) winInput.placeholder = `Last win: ${last.win || '...'}`;
      if (!tomorrowTasks.value) tomorrowTasks.placeholder = `Last plan: ${last.tasks || '...'}`;
    }
  }
  loadLastJournalPreview();
});