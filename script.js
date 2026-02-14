const titleInput = document.getElementById("eventTitle");
const dateInput = document.getElementById("eventDate");
const categoryInput = document.getElementById("eventCategory");
const descInput = document.getElementById("eventDesc");

const addBtn = document.getElementById("addEventBtn");
const clearBtn = document.getElementById("clearEventsBtn");
const sampleBtn = document.getElementById("sampleEventsBtn");
const eventsContainer = document.getElementById("eventsContainer");
const keySpan = document.getElementById("keyPressed");

addBtn.addEventListener("click", () => {
  if (titleInput.value === "" || dateInput.value === "") {
    alert("Please fill all required fields");
    return;
  }

  createEventCard(
    titleInput.value,
    dateInput.value,
    categoryInput.value,
    descInput.value
  );

  titleInput.value = "";
  dateInput.value = "";
  descInput.value = "";
});

function createEventCard(title, date, category, desc) {
  const card = document.createElement("div");
  card.className = "event-card";

  card.innerHTML = `
    <button class="delete-btn">×</button>
    <h3>${title}</h3>
    <p>📅 ${date}</p>
    <span class="tag">${category}</span>
    <p>${desc}</p>
  `;

  card.querySelector(".delete-btn").addEventListener("click", () => {
    card.remove();
  });

  eventsContainer.appendChild(card);
}


clearBtn.addEventListener("click", () => {
  eventsContainer.innerHTML = "";
});


sampleBtn.addEventListener("click", () => {
  eventsContainer.innerHTML = "";

  createEventCard(
    "Web Development Conference",
    "2026-02-15",
    "Conference",
    "Annual conference on modern web technologies."
  );

  createEventCard(
    "JavaScript Workshop",
    "2026-02-20",
    "Workshop",
    "Hands-on JavaScript learning session."
  );
});

document.addEventListener("keydown", (e) => {
  keySpan.textContent = e.key;
});
