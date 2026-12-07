const $ = (selector) => document.querySelector(selector);
const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mainNav.classList.remove("open")));
$("#year").textContent = new Date().getFullYear();

let selectedRole = null;
let supabaseClient = null;
const cfg = window.SCHOOL_SUPABASE_CONFIG || {};
if (window.supabase && cfg.url && cfg.anonKey &&
    !cfg.url.startsWith("YOUR_") && !cfg.anonKey.startsWith("YOUR_")) {
  supabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
}

const roleNames = { parent: "Parents Login", teacher: "Teacher Login", admin: "Admin Login" };
document.querySelectorAll("[data-role]").forEach(card => {
  card.addEventListener("click", () => {
    selectedRole = card.dataset.role;
    $("#loginRoleLabel").textContent = roleNames[selectedRole].toUpperCase();
    $("#loginTitle").textContent = roleNames[selectedRole];
    $("#loginPanel").hidden = false;
    $("#otpArea").hidden = true;
    $("#formMessage").textContent = "";
    $("#loginPanel").scrollIntoView({ behavior: "smooth", block: "center" });
  });
});
$("#closePanel").addEventListener("click", () => $("#loginPanel").hidden = true);

$("#loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const mobile = $("#mobile").value.trim();
  const message = $("#formMessage");
  if (!/^[6-9]\d{9}$/.test(mobile)) {
    message.textContent = "कृपया सही 10-digit mobile number दर्ज करें।";
    return;
  }
  if (!supabaseClient) {
    message.textContent = "Supabase अभी connect नहीं है। पहले config.js में Project URL और publishable key जोड़ें।";
    return;
  }
  const phone = "+91" + mobile;
  const { error } = await supabaseClient.auth.signInWithOtp({ phone });
  if (error) {
    message.textContent = "OTP नहीं भेजा जा सका: " + error.message;
    return;
  }
  $("#otpArea").hidden = false;
  message.textContent = "OTP भेज दिया गया है। SMS में आया OTP दर्ज करें।";
});

$("#verifyOtp").addEventListener("click", async () => {
  const mobile = $("#mobile").value.trim();
  const token = $("#otp").value.trim();
  const message = $("#formMessage");
  if (!supabaseClient || !selectedRole) return;
  if (!/^\d{6}$/.test(token)) {
    message.textContent = "कृपया 6-digit OTP दर्ज करें।";
    return;
  }
  const { data, error } = await supabaseClient.auth.verifyOtp({
    phone: "+91" + mobile, token, type: "sms"
  });
  if (error) {
    message.textContent = "OTP verify नहीं हुआ: " + error.message;
    return;
  }
  // A verified phone number alone must NOT grant a role. The secure role/profile
  // check and role-specific dashboards will be added after the Supabase schema is deployed.
  message.textContent = "Mobile verify हो गया। School द्वारा account role assign होने के बाद portal access मिलेगा।";
  console.info("Authenticated user:", data.user?.id, "Requested portal:", selectedRole);
});
