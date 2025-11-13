


export function formatTime(minutes, seconds) {
  return `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
}


export function logEvent(message) {
  const time = new Date().toLocaleTimeString();
  console.log(`[${time}] ${message}`);
}
