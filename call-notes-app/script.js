/* ================= DOM ELEMENTS ================= */
const cardsContainer = document.querySelector(".cards");
console.dir (cardsContainer);
const addBtn = document.getElementById("addBtn");
const closeFormBtn = document.getElementById("closeForm");
const formView = document.getElementById("formView");
const cardView = document.getElementById("cardView");

const form = document.querySelector(".note-form");

const prevBtn = document.getElementById("prevbtn");
const nextBtn = document.getElementById("nextbtn");

/* ================= STATE ================= */
let notes = JSON.parse(localStorage.getItem("notes")) || [];

/* ================= UI TOGGLE ================= */
addBtn.addEventListener("click", () => {
  cardView.classList.add("hidden");
  formView.classList.remove("hidden");
});

closeFormBtn.addEventListener("click", () => {
  formView.classList.add("hidden");
  cardView.classList.remove("hidden");
});

/* ================= RENDER CARDS ================= */
function renderCards() {
  cardsContainer.innerHTML = "";

  const visibleNotes = notes.slice(0,3);

  visibleNotes.forEach(note => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <div class="card-actions-top">
        <span class="urgency ${note.category}"></span>
        <button class="delete-btn" data-id="${note.id}">✕</button>
      </div>


      <img src="${note.image}" alt="${note.name}" />

      <div class="card-content">
        <h3>${note.name}</h3>

        <div class="info-row">
          <span class="label">Home town</span>
          <span class="value">${note.town}</span>
        </div>

        <div class="info-row">
          <span class="label">Phone</span>
          <span class="value">${note.phone || 9468093302}</span>
        </div>

        <div class="card-actions">
          <button class="call-btn" data-phone="${note.phone}">Call</button>
          <button class="msg-btn" data-phone="${note.phone}">WhatsApp</button>
        </div>

      </div>
    `;

    cardsContainer.appendChild(card);
  });
}

/* ================= FILTER LOGIC ================= */
const filterDots = document.querySelectorAll(".dot");
filterDots.forEach(dot => {
  dot.addEventListener("click", () => {
    const filter = dot.dataset.filter;

    if (filter === "all") {
      notes = JSON.parse(localStorage.getItem("notes")) || [];
    } else {
      const allNotes = JSON.parse(localStorage.getItem("notes")) || [];
      notes = allNotes.filter(note => note.category === filter);
    }

    renderCards();
  });
});

/* ================= DELETE LOGIC ================= */
cardsContainer.addEventListener("click", function (e) {
  if (!e.target.classList.contains("delete-btn")) return;

  const id = Number(e.target.dataset.id);

  const confirmDelete = confirm("Delete this card?");
  if (!confirmDelete) return;

  // remove note
  notes = notes.filter(note => note.id !== id);

  // update storage
  localStorage.setItem("notes", JSON.stringify(notes));

  // re-render cards
  renderCards();
});


/* ================= ARROW LOGIC ================= */
nextBtn.addEventListener("click", () => {
  if (notes.length <= 1) return;

  const first = notes.shift(); // remove first
  notes.push(first);          // add to end

  renderCards();
});


prevBtn.addEventListener("click", () => {
  if (notes.length <= 1) return;

  const last = notes.pop();   // remove last
  notes.unshift(last);        // add to start

  renderCards();
});

/* ================= CALL/MSG BUTTON SUBMIT ================= */
cardsContainer.addEventListener("click", (e) => {

  // CALL
  if (e.target.classList.contains("call-btn")) {
    const phone = e.target.dataset.phone;
    window.location.href = `tel:${phone}`;
  }

  // WHATSAPP
  if (e.target.classList.contains("msg-btn")) {
    const phone = e.target.dataset.phone;
    window.open(`https://wa.me/${phone}`, "_blank");
  }

});

/* ================= FORM SUBMIT ================= */
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const image = document.getElementById("image").value.trim();
  const name = document.getElementById("name").value.trim();
  const town = document.getElementById("town").value.trim();
  const rawPhone = document.getElementById("phone").value.trim();

  const categoryInput = document.querySelector(
    'input[name="category"]:checked'
  );

  // validate fields
  if (!image || !name || !town || !rawPhone || !categoryInput) {
    alert("Please fill all fields and select a category");
    return;
  }

  // validate Indian phone number (10 digits)
  if (!/^[6-9][0-9]{9}$/.test(rawPhone)) {
    alert("Enter a valid 10-digit Indian mobile number");
    return;
  }

  // add country code (NO +)
  const phone = "91" + rawPhone;

  const note = {
    id: Date.now(),
    image,
    name,
    town,
    phone,
    category: categoryInput.value
  };

  notes.push(note);
  localStorage.setItem("notes", JSON.stringify(notes));

  form.reset();
  formView.classList.add("hidden");
  cardView.classList.remove("hidden");

  renderCards();
});


/* ================= INIT ================= */
renderCards();
