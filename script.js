// ✅ Your EmailJS Credentials (Public safe)
const EMAILJS_PUBLIC_KEY = "abGynBvQbAUeo2ja-";
const EMAILJS_SERVICE_ID = "service_cyvf5ol";
const EMAILJS_TEMPLATE_ID = "template_uzxdrda";

// init EmailJS
emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

const form = document.getElementById("contact-form");
const statusEl = document.getElementById("status");
const btn = document.getElementById("btn");
const btnText = document.getElementById("btn-text");
const spinner = document.getElementById("spinner");

// footer year
document.getElementById("year").textContent = new Date().getFullYear();

function setLoading(isLoading) {
  btn.disabled = isLoading;
  spinner.style.display = isLoading ? "inline-block" : "none";
  btnText.textContent = isLoading ? "Sending..." : "Send Message";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  statusEl.textContent = "";

  // Honeypot check (anti-bot)
  const honeypot = document.getElementById("website").value.trim();
  if (honeypot) return;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    statusEl.textContent = "সব ফিল্ড পূরণ করো।";
    return;
  }
  if (!isValidEmail(email)) {
    statusEl.textContent = "সঠিক ইমেইল দাও।";
    return;
  }

  setLoading(true);

  try {
    // Must match template variables:
    // {{subject}}, {{name}}, {{email}}, {{message}}
    const templateParams = { subject, name, email, message };

    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);

    statusEl.textContent = "✅ Message sent successfully!";
    form.reset();
  } catch (err) {
    console.error("EmailJS error:", err);
    statusEl.textContent = "❌ Send failed. আবার চেষ্টা করো।";
  } finally {
    setLoading(false);
  }
});
