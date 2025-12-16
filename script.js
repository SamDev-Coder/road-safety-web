import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

// ===== FIREBASE CONFIG =====
const firebaseConfig = {
  apiKey: "AIzaSyCLkZRhLpaoKmwl_6vIUjMAqV0y9xcSnPM",
  authDomain: "road-safety-app-20c72.firebaseapp.com",
  projectId: "road-safety-app-20c72",
  storageBucket: "road-safety-app-20c72.firebasestorage.app",
  messagingSenderId: "250321381956",
  appId: "1:250321381956:web:05cb011717f6a4cb352a11"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ===== STATES DROPDOWN =====
const states = [
  "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue",
  "Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu",
  "Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi",
  "Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo",
  "Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara","FCT - Abuja"
];

const stateSelect = document.getElementById("state");
states.forEach(state => {
  const option = document.createElement("option");
  option.value = state;
  option.textContent = state;
  stateSelect.appendChild(option);
});

// ===== FORM SUBMISSION =====
const regForm = document.getElementById("regForm");
const msg = document.getElementById("msg");

regForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    fullname: document.getElementById("fullname").value,
    replacementNo: document.getElementById("replacementNo").value,
    nin: document.getElementById("nin").value,
    state: document.getElementById("state").value,
    lga: document.getElementById("lga").value,
    nextOfKin: document.getElementById("nok").value,
    email: document.getElementById("email").value,
    address: document.getElementById("address").value,
    qualification: document.getElementById("qualification").value,
    maritalStatus: document.getElementById("marital").value,
    status: "Pending",
    createdAt: new Date()
  };

  try {
    await addDoc(collection(db, "roadSafetyApplicants"), data);
    msg.innerText = "✅ Application submitted successfully!";
    msg.style.color = "green";
    msg.style.textAlign = "center";

    setTimeout(() => { msg.innerText = ""; }, 4000);
    regForm.reset();
  } catch (err) {
    console.error(err);
    msg.innerText = "❌ Error submitting form";
    msg.style.color = "red";
    msg.style.textAlign = "center";
  }
});
