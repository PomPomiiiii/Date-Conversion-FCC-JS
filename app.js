const currentDate = new Date();

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const offset = currentDate.getTimezoneOffset();
const sign = offset <= 0 ? "+" : "-";
const absOffset = Math.abs(offset);
const timezone =
  "GMT" + sign +
  String(Math.floor(absOffset / 60)).padStart(2, "0") +
  String(absOffset % 60).padStart(2, "0");

const currentDateFormat =
  "Current Date and Time: " +
  days[currentDate.getDay()] + " " +
  months[currentDate.getMonth()] + " " +
  String(currentDate.getDate()).padStart(2, "0") + " " +
  currentDate.getFullYear() + " " +
  String(currentDate.getHours()).padStart(2, "0") + ":" +
  String(currentDate.getMinutes()).padStart(2, "0") + ":" +
  String(currentDate.getSeconds()).padStart(2, "0") + " " +
  timezone;

console.log(currentDateFormat);

function formatDateMMDDYYYY(date) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const year = date.getFullYear();

  return `Formatted Date (MM/DD/YYYY): ${month}/${day}/${year}`;
}

function formatDateLong(date) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();

  return `Formatted Date (Month Day, Year): ${month} ${day}, ${year}`;
}