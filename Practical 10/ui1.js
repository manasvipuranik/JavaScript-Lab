import { logEvent } from './helper.js';

export function handleViewportChange() {
  if (window.innerWidth < 600) {
    document.body.style.background = '#f0f8ff';
  } else {
    document.body.style.background = 'white';
  }
}

export function addDynamicSessions() {
  const sessionsDiv = document.getElementById('sessions');
  sessionsDiv.addEventListener('click', (e) => {
    if (e.target.classList.contains('session')) {
      alert("You selected: " + e.target.textContent);
      logEvent(`Clicked on: ${e.target.textContent}`);
    }
  });
}

export function addNewSession() {
  const sessionsDiv = document.getElementById('sessions');
  const title = prompt("Enter session name (e.g. React Basics):");
  if (!title) return alert("Session name required!");

  const timeInput = prompt("Enter session time (e.g. 14:00):");
  if (!timeInput || !/^\d{2}:\d{2}$/.test(timeInput)) {
    return alert("Invalid time format! Use HH:MM (e.g. 09:30)");
  }

  const newSession = document.createElement('div');
  newSession.classList.add('session');
  newSession.dataset.time = timeInput;
  newSession.textContent = `${title} - ${timeInput}`;

  sessionsDiv.appendChild(newSession);
  logEvent(`Added new session: ${title} at ${timeInput}`);
}
