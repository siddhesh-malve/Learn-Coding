// ===============================
// DOM ELEMENTS
// ===============================

const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");

const step1Indicator = document.getElementById("step1Indicator");
const step2Indicator = document.getElementById("step2Indicator");

// FORM INPUTS
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const phoneInput = document.getElementById("phone");
const role = document.getElementById("role");

// LOCATION STEPPER
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const locationInput = document.getElementById("locations");

// PROFILE IMAGE
const profileImage = document.getElementById("profileImage");
const profilePreview = document.getElementById("profilePreview");
const uploadPlaceholder = document.getElementById("uploadPlaceholder");
const removeImage = document.getElementById("removeImage");

// STEP 2 FILES
const idProof = document.getElementById("idProof");
const license = document.getElementById("license");

const submitBtn = document.getElementById("submitBtn");

// ===============================
// STEP NAVIGATION
// ===============================

nextBtn.addEventListener("click", function () {

  step1.classList.remove("active");
  step2.classList.add("active");

  step1Indicator.classList.remove("active");
  step2Indicator.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

backBtn.addEventListener("click", function () {

  step2.classList.remove("active");
  step1.classList.add("active");

  step2Indicator.classList.remove("active");
  step1Indicator.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ===============================
// PROFILE IMAGE PREVIEW
// ===============================

profileImage.addEventListener("change", function () {

  const file = this.files[0];

  if (file) {

    const reader = new FileReader();

    reader.onload = function (e) {

      profilePreview.src = e.target.result;

      profilePreview.style.display = "block";

      uploadPlaceholder.style.display = "none";
    };

    reader.readAsDataURL(file);
  }
});

// REMOVE IMAGE

removeImage.addEventListener("click", function () {

  profileImage.value = "";

  profilePreview.src = "";

  profilePreview.style.display = "none";

  uploadPlaceholder.style.display = "flex";
});

// ===============================
// LOCATION STEPPER
// ===============================

increaseBtn.addEventListener("click", function () {

  let currentValue = parseInt(locationInput.value) || 1;

  locationInput.value = currentValue + 1;
});

decreaseBtn.addEventListener("click", function () {

  let currentValue = parseInt(locationInput.value) || 1;

  if (currentValue > 1) {
    locationInput.value = currentValue - 1;
  }
});

// ===============================
// PHONE FORMATTER
// FORMAT: +1-212-456-7890
// ===============================

phoneInput.addEventListener("input", function (e) {

  let numbers = e.target.value.replace(/\D/g, "");

  numbers = numbers.substring(0, 11);

  let formatted = "";

  if (numbers.length > 0) {
    formatted = "+" + numbers.substring(0, 1);
  }

  if (numbers.length > 1) {
    formatted += "-" + numbers.substring(1, 4);
  }

  if (numbers.length > 4) {
    formatted += "-" + numbers.substring(4, 7);
  }

  if (numbers.length > 7) {
    formatted += "-" + numbers.substring(7, 11);
  }

  e.target.value = formatted;

  validateStep1();
});

// ===============================
// STEP 1 VALIDATION
// ===============================

function validateStep1() {

  const phonePattern = /^\+\d-\d{3}-\d{3}-\d{4}$/;

  const isFirstNameValid =
    firstName.value.trim() !== "";

  const isLastNameValid =
    lastName.value.trim() !== "";

  const isPhoneValid =
    phonePattern.test(phoneInput.value);

  const isRoleValid =
    role.value !== "";

  if (
    isFirstNameValid &&
    isLastNameValid &&
    isPhoneValid &&
    isRoleValid
  ) {
    nextBtn.disabled = false;
  } else {
    nextBtn.disabled = true;
  }
}

// ===============================
// STEP 2 VALIDATION
// ===============================

function validateStep2() {

  const isIdProofUploaded =
    idProof.files.length > 0;

  const isLicenseUploaded =
    license.files.length > 0;

  if (
    isIdProofUploaded &&
    isLicenseUploaded
  ) {
    submitBtn.disabled = false;
  } else {
    submitBtn.disabled = true;
  }
}

// ===============================
// EVENT LISTENERS
// ===============================

firstName.addEventListener("input", validateStep1);

lastName.addEventListener("input", validateStep1);

role.addEventListener("change", validateStep1);

idProof.addEventListener("change", validateStep2);

license.addEventListener("change", validateStep2);

document.getElementById("removeIdProof").addEventListener("click", function () {
  idProof.value = "";
  validateStep2();
});

document.getElementById("removeLicense").addEventListener("click", function () {
  license.value = "";
  validateStep2();
});

// ===============================
// INITIAL BUTTON STATES
// ===============================

nextBtn.disabled = true;

submitBtn.disabled = true; 