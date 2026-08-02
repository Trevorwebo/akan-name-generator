/* =========================================================
   Data: the seven Akan day-names
   ========================================================= */
const AKAN_NAMES = {
  Sunday: { male: "Kwasi", female: "Akosua" },
  Monday: { male: "Kwadwo", female: "Adwoa" },
  Tuesday: { male: "Kwabena", female: "Abenaa" },
  Wednesday: { male: "Kwaku", female: "Akua" },
  Thursday: { male: "Yaw", female: "Yaa" },
  Friday: { male: "Kofi", female: "Afua" },
  Saturday: { male: "Kwame", female: "Ama" },
};

// Order used to draw the wheel, starting at 12 o'clock and moving clockwise.
const WHEEL_ORDER = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// Zeller's Congruence returns an index where 0 = Saturday, 1 = Sunday, ...
const ZELLER_INDEX_TO_DAY = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

/* =========================================================
   Core calculation
   ========================================================= */

/**
 * Calculates the day of the week for a given Gregorian date using
 * Zeller's Congruence:
 *
 *   h = ( DD + floor(13(MM'+1)/5) + YY + floor(YY/4) + floor(CC/4) - 2*CC ) mod 7
 *
 * where MM'/YY are adjusted so that January and February are treated
 * as months 13 and 14 of the *previous* year, CC is the century
 * (first two digits of the year) and YY is the year within the century.
 *
 * @param {number} day   1-31
 * @param {number} month 1-12
 * @param {number} year  four-digit year
 * @returns {string} the day name, e.g. "Sunday"
 */
function calculateDayOfWeek(day, month, year) {
  let adjustedMonth = month;
  let adjustedYear = year;

  if (adjustedMonth < 3) {
    adjustedMonth += 12;
    adjustedYear -= 1;
  }

  const CC = Math.floor(adjustedYear / 100);
  const YY = adjustedYear % 100;

  let h =
    day +
    Math.floor((13 * (adjustedMonth + 1)) / 5) +
    YY +
    Math.floor(YY / 4) +
    Math.floor(CC / 4) -
    2 * CC;

  h = ((h % 7) + 7) % 7; // keep the result positive

  return ZELLER_INDEX_TO_DAY[h];
}

/** Returns true if the given day/month/year form a real calendar date. */
function isRealDate(day, month, year) {
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

/* =========================================================
   Validation
   ========================================================= */

function validateInput({ day, month, year, gender }) {
  if (!day || !month || !year) {
    return "Please fill in your full birthdate (day, month and year).";
  }
  if (month < 1 || month > 12) {
    return "Please enter a month between 1 and 12.";
  }
  if (day < 1 || day > 31) {
    return "Please enter a day between 1 and 31.";
  }
  if (!isRealDate(day, month, year)) {
    return "That date doesn't exist on the calendar — please double-check it.";
  }
  if (!gender) {
    return "Please choose a gender so we can pick the right name.";
  }
  return null; // no errors
}

/* =========================================================
   Wheel rendering
   ========================================================= */

const WHEEL_CENTER = 210;
const WHEEL_INNER_R = 90;
const WHEEL_OUTER_R = 196;
const SEGMENT_COUNT = WHEEL_ORDER.length;
const SEGMENT_ANGLE = 360 / SEGMENT_COUNT;

function polarToCartesian(cx, cy, r, angleDeg) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
}

function describeWedge(cx, cy, innerR, outerR, startAngle, endAngle) {
  const outerStart = polarToCartesian(cx, cy, outerR, endAngle);
  const outerEnd = polarToCartesian(cx, cy, outerR, startAngle);
  const innerStart = polarToCartesian(cx, cy, innerR, startAngle);
  const innerEnd = polarToCartesian(cx, cy, innerR, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 0 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerStart.x} ${innerStart.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 1 ${innerEnd.x} ${innerEnd.y}`,
    "Z",
  ].join(" ");
}

function buildWheel() {
  const group = document.getElementById("wheelSegments");
  if (!group) return;

  const svgNS = "http://www.w3.org/2000/svg";

  WHEEL_ORDER.forEach((dayName, index) => {
    const startAngle = index * SEGMENT_ANGLE;
    const endAngle = startAngle + SEGMENT_ANGLE;
    const midAngle = (startAngle + endAngle) / 2;

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      describeWedge(WHEEL_CENTER, WHEEL_CENTER, WHEEL_INNER_R, WHEEL_OUTER_R, startAngle, endAngle)
    );
    path.setAttribute("class", "wheel-segment");
    path.dataset.day = dayName;
    group.appendChild(path);

    const labelPos = polarToCartesian(WHEEL_CENTER, WHEEL_CENTER, (WHEEL_INNER_R + WHEEL_OUTER_R) / 2, midAngle);
    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("x", labelPos.x);
    label.setAttribute("y", labelPos.y);
    label.setAttribute("class", "wheel-day-label");
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("dominant-baseline", "middle");
    label.dataset.day = dayName;
    label.textContent = dayName.slice(0, 3);
    group.appendChild(label);
  });
}

function highlightWheelDay(dayName) {
  document.querySelectorAll(".wheel-segment").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.day === dayName);
  });
  document.querySelectorAll(".wheel-day-label").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.day === dayName);
  });
}

function resetWheel() {
  document.querySelectorAll(".wheel-segment, .wheel-day-label").forEach((el) => {
    el.classList.remove("is-active");
  });
}

/* =========================================================
   Wiring up the page
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  buildWheel();

  const form = document.getElementById("birthForm");
  const resultSection = document.getElementById("resultSection");
  const resultDay = document.getElementById("resultDay");
  const resultName = document.getElementById("resultName");
  const resultCopy = document.getElementById("resultCopy");
  const resetBtn = document.getElementById("resetBtn");

  const dayInput = document.getElementById("day");
  const monthInput = document.getElementById("month");
  const yearInput = document.getElementById("year");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const day = parseInt(dayInput.value, 10);
    const month = parseInt(monthInput.value, 10);
    const year = parseInt(yearInput.value, 10);
    const genderInput = form.querySelector('input[name="gender"]:checked');
    const gender = genderInput ? genderInput.value : null;

    [dayInput, monthInput, yearInput].forEach((el) => el.classList.remove("field-invalid"));

    const errorMessage = validateInput({ day, month, year, gender });
    if (errorMessage) {
      alert(errorMessage);
      if (!day || day < 1 || day > 31) dayInput.classList.add("field-invalid");
      if (!month || month < 1 || month > 12) monthInput.classList.add("field-invalid");
      if (!year) yearInput.classList.add("field-invalid");
      resultSection.hidden = true;
      return;
    }

    const dayName = calculateDayOfWeek(day, month, year);
    const akanName = AKAN_NAMES[dayName][gender];

    resultDay.textContent = `Born on a ${dayName}`;
    resultName.textContent = akanName;
    resultCopy.textContent = `In the Akan tradition, ${gender === "male" ? "boys" : "girls"} born on ${dayName} are given the name "${akanName}".`;

    resultSection.hidden = false;
    highlightWheelDay(dayName);
    resultSection.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    [dayInput, monthInput, yearInput].forEach((el) => el.classList.remove("field-invalid"));
    resultSection.hidden = true;
    resetWheel();
    dayInput.focus();
  });
});