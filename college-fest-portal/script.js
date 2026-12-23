const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

const events = [
  {name:"Hackathon", type:"Technical", when:"18 Feb, 9:00 AM", venue:"Computer Lab"},
  {name:"Coding Contest", type:"Technical", when:"19 Feb, 11:00 AM", venue:"Lab 2"},
  {name:"Dance Battle", type:"Cultural", when:"18 Feb, 5:00 PM", venue:"Auditorium"},
  {name:"Battle of Bands", type:"Cultural", when:"20 Feb, 6:00 PM", venue:"Open Stage"},
  {name:"Football", type:"Sports", when:"19 Feb, 8:00 AM", venue:"Ground"},
  {name:"Chess", type:"Sports", when:"20 Feb, 10:00 AM", venue:"Library Hall"}
];

// Mobile menu and active link
$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
const current = location.pathname.split("/").pop().replace(".html","") || "index";
$$("#nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === current + ".html"));

// Countdown
if ($("#countdown")) {
  const days = Math.ceil((new Date("2027-02-18T09:00:00") - new Date()) / 86400000);
  $("#countdown").textContent = days > 0 ? `${days} days to go` : "Thank you for your interest in Tarang 2027";
}

// Event listing, filter and search
if ($("#events")) {
  let filter = "all";
  const render = () => {
    const q = $("#search").value.toLowerCase();
    const list = events.filter(e => (filter === "all" || e.type === filter) && e.name.toLowerCase().includes(q));
    $("#events").innerHTML = list.map(e => `<article class="event"><div><h3>${e.name}</h3><p>${e.when}, ${e.venue}</p></div><a href="register.html?event=${encodeURIComponent(e.name)}">Register</a></article>`).join("") || "<p>No events found. Try another search.</p>";
  };
  $("#search").oninput = render;
  $$(".filters button").forEach(b => b.onclick = () => {
    filter = b.dataset.f;
    $$(".filters button").forEach(x => x.classList.toggle("on", x === b));
    render();
  });
  render();
}

// Registration
if ($("#regForm")) {
  events.forEach(e => $("#eventSelect").add(new Option(e.name)));
  const chosen = new URLSearchParams(location.search).get("event");
  if (events.some(e => e.name === chosen)) $("#eventSelect").value = chosen;
  $("#regForm").onsubmit = ev => {
    ev.preventDefault();
    const data = Object.fromEntries(new FormData(ev.target));
    const saved = JSON.parse(localStorage.getItem("registrations") || "[]");
    if (saved.some(r => r.email === data.email && r.event === data.event)) {
      $("#msg").textContent = "This email is already registered for this event.";
      return;
    }
    localStorage.setItem("registrations", JSON.stringify([...saved, data]));
    $("#msg").textContent = `Registered for ${data.event} (saved in this browser).`;
    ev.target.reset();
  };
}

// Gallery lightbox
$$(".gallery button").forEach(b => b.onclick = () => {
  $("#box div").textContent = b.textContent;
  $("#box").showModal();
});

// Contact form (demo)
if ($("#contactForm")) $("#contactForm").onsubmit = e => {
  e.preventDefault();
  $("#sent").textContent = "Demo form: your message was checked but not sent.";
  e.target.reset();
};
