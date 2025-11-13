
import { startCountdown, highlightActiveSession } from './timer1.js';
import { handleViewportChange, addDynamicSessions, addNewSession } from './ui1.js';


const countdownDisplay = document.getElementById('countdown');
const addSessionBtn = document.getElementById('addSessionBtn');

startCountdown(300, countdownDisplay);

setInterval(highlightActiveSession, 60000);
highlightActiveSession();

window.addEventListener('resize', handleViewportChange);
handleViewportChange();


addDynamicSessions();


addSessionBtn.addEventListener('click', addNewSession);
