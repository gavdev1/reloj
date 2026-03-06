const clock = document.querySelector('#clock');
const date = document.querySelector('#date');
let lastDay;


function getDate(currentDate) {
  const month = currentDate.toLocaleString('es-ES', { month: 'long' })
  
  date.textContent = `Hoy es ${currentDate.getDate()} de ${month} de ${currentDate.getFullYear()}`
  lastDay = currentDate.getDate();
  
}


function getHour(currentDate) {
  const hour = String(currentDate.getHours()).padStart(2, 0);
  const minutes = String(currentDate.getMinutes()).padStart(2, 0);
  const seconds = String(currentDate.getSeconds()).padStart(2, 0);
  
  clock.textContent = `${hour}:${minutes}:${seconds}`
}

function updateClock() {
  const currentDate = new Date();
  getHour(currentDate);
  
  lastDay !== currentDate.getDate() && getDate(currentDate)
}

updateClock();
setInterval(() => updateClock(), 1000)