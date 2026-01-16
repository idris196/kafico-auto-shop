let currentUser = null;
let users = [];

const services = [
  { id: 1, name: "Oil Change", price: 555, description: "Complete oil change with filter replacement. Includes multi-point inspection.", icon: "🛣️" },
  { id: 2, name: "Brake Repair", price: 3050, description: "Brake pad replacement and rotor resurfacing. Includes brake fluid check.", icon: "🛑" },
  { id: 3, name: "Engine Diagnostics", price: 1500, description: "Complete computer diagnostic scan to identify engine issues.", icon: "🔍" },
  { id: 4, name: "Tire Rotation", price: 1200, description: "Professional tire rotation and pressure check for even wear.", icon: "🔄" },
  { id: 5, name: "Battery Replacement", price: 900, description: "Battery testing and replacement with 3-year warranty.", icon: "🔋" },
  { id: 6, name: "Transmission Service", price: 1350, description: "Transmission fluid change and filter replacement.", icon: "⚙️" },
  { id: 7, name: "Air Conditioning", price: 2750, description: "A/C system inspection, recharge, and leak detection.", icon: "❄️" },
  { id: 8, name: "Tune-Up Service", price: 1700, description: "Complete engine tune-up including spark plugs and filters.", icon: "🔧" }
];

document.addEventListener("DOMContentLoaded", function () {
  loadServices();
  checkLoginStatus?.(); // safe optional call if function exists
  users.push(
    { id: 1, name: "Ali Jamal", email: "alijamal@gmail.com", phone: "07865125678", password: "alijamal@2024" },
    { id: 2, name: "Aliyah June", email: "aliyahjune@gmail.com", phone: "07675543156", password: "@aliyahjune30" }
  );
});

function showSection(sectionName) {
  document.querySelectorAll(".section").forEach(section => {
    section.classList.remove("active");
  });

  const sectionToShow = document.getElementById(sectionName);
  if (sectionToShow) {
    sectionToShow.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function loadServices() {
  const servicesGrid = document.getElementById("servicesGrid");
  servicesGrid.innerHTML = "";
  services.forEach(service => {
    const serviceCard = document.createElement("div");
    serviceCard.className = "service-card";
    serviceCard.innerHTML = `
      <div class="service-image">${service.icon}</div>
      <div class="service-content">
        <h3>${service.name}</h3>
        <p>${service.description}</p>
        <div class="service-price">Ksh ${service.price.toLocaleString()}</div>
        <button class="btn btn-primary" onclick="contactForService('${service.name}')" style="width: 100%;">Book appointment</button>
      </div>
    `;
    servicesGrid.appendChild(serviceCard);
  });
}

function contactForService(serviceName) {
  showSection("booking");
  document.getElementById("bookingService").value = serviceName;
}

function submitContactForm(event) {
  event.preventDefault();
  alert("Thank you for your message! We'll get back to you within 24 hours.");
  event.target.reset();
}

function submitBookingForm(event) {
  event.preventDefault();

  const name = document.getElementById("bookingName").value.trim();
  const service = document.getElementById("bookingService").value;
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("bookingTime").value;

  if (!name || !service || !date || !time) {
    alert("Please fill in all fields.");
    return;
  }

  alert(`Thank you, ${name}! Your appointment for ${service} on ${date} at ${time} has been booked.`);
event.target.reset();
  showSection("home");
}

function showLogin() {
  document.getElementById("loginModal").style.display = "block";
}

function showSignup() {
  document.getElementById("signupModal").style.display = "block";
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none";
}

function login(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    currentUser = user;
    updateAuthDisplay();
    closeModal("loginModal");
    alert("Login successful!");
  } else {
    alert("Invalid email or password");
  }
}

function signup(event) {
  event.preventDefault();
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const phone = document.getElementById("signupPhone").value;
  const password = document.getElementById("signupPassword").value;

  if (users.find(u => u.email === email)) {
    alert("Email already exists");
    return;
  }

  const newUser = { id: Date.now(), name, email, phone, password };
  users.push(newUser);
  currentUser = newUser;
  updateAuthDisplay();
  closeModal("signupModal");
  alert("Account created successfully!");
}

function logout() {
  currentUser = null;
  updateAuthDisplay();
  alert("Logged out successfully!");
}

function updateAuthDisplay() {
  const authButtons = document.getElementById("authButtons");
  const logoutBtn = document.getElementById("logoutBtn");
  const userGreeting = document.getElementById("userGreeting");

  if (currentUser) {
    authButtons.classList.add("hidden");
    logoutBtn.classList.remove("hidden");
    userGreeting.classList.remove("hidden");
    userGreeting.textContent = Welcome, $ ("currentUser.name");
  } else {
    authButtons.classList.remove("hidden");
    logoutBtn.classList.add("hidden");
    userGreeting.classList.add("hidden");
  }
}

window.onclick = function (event) {
  document.querySelectorAll(".modal").forEach(modal => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
};