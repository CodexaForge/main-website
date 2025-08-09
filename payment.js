function validateNameFormat(name) {
  return /^[a-z0-9_.-]+$/.test(name);
}

function showNameValidationIcon() {
  const nameInput = document.getElementById("name");
  const nameIcon = document.getElementById("nameIcon");
  const nameError = document.getElementById("nameError");
  const rawValue = nameInput.value;
  const trimmedValue = rawValue.trim();

  nameError.textContent = "";
  nameError.classList.add("hidden");

  if (trimmedValue === "") {
    nameIcon.className = "";
  } else if (/[\s]/.test(rawValue)) {
    // Detect space anywhere, not just trimmed
    nameIcon.className = "fa-solid fa-circle-xmark text-red-500";
    nameError.textContent = "Spaces are not allowed in the username.";
    nameError.classList.remove("hidden");
  } else if (!validateNameFormat(trimmedValue)) {
    nameIcon.className = "fa-solid fa-circle-xmark text-red-500";
    nameError.textContent =
      "Only lowercase letters (a–z) and _ , - , . are allowed.";
    nameError.classList.remove("hidden");
  } else {
    nameIcon.className = "fa-solid fa-circle-check text-green-400";
  }
}

function validateEmailFormat(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.endsWith(".com");
}

function showEmailValidationIcon() {
  const emailInput = document.getElementById("email");
  const emailIcon = document.getElementById("emailIcon");
  const value = emailInput.value.trim();

  if (value === "") {
    emailIcon.className = ""; // No icon
  } else if (validateEmailFormat(value)) {
    emailIcon.className = "fa-solid fa-circle-check text-green-400";
  } else {
    emailIcon.className = "fa-solid fa-circle-xmark text-red-500";
  }
}

document
  .getElementById("email")
  .addEventListener("input", showEmailValidationIcon);

document
  .getElementById("payForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const packageType = document.getElementById("packageType").value;
    const messagePara = document.getElementById("paymentMessage");

    // Trigger icon update on submit too
    showEmailValidationIcon();

    if (!name || !email || !packageType) {
      displayMessage("Please fill in all fields.", "red");
      return;
    }

    if (!validateEmailFormat(email)) {
      displayMessage("Please enter a valid email address.", "red");
      return;
    }

    messagePara.textContent = "🔄 Redirecting...";
    messagePara.className = "text-orange-300 text-center text-sm mt-4";

    try {
      const response = await fetch("/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, package: packageType }),
      });

      const result = await response.json();

      if (result.success && result.redirect_url) {
        window.location.href = result.redirect_url;
      } else {
        displayMessage(`❌ ${result.error || "Payment failed."}`, "red");
      }
    } catch (err) {
      displayMessage("❌ Network error. Try again.", "red");
    }
  });

function displayMessage(msg, color = "red") {
  const para = document.getElementById("paymentMessage");
  para.textContent = msg;
  para.className = `text-${color}-400 text-center text-sm mt-4`;
}
window.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const packageFromURL = urlParams.get("package");
  const select = document.getElementById("packageType");

  if (
    packageFromURL &&
    ["basic", "standard", "premium"].includes(packageFromURL)
  ) {
    select.value = packageFromURL;
  }
});
