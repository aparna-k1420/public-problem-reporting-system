const STORAGE_KEY = "civictrack-reports-v1";

const sampleReports = [
  {id:"CT-1024",title:"Streetlight not working",category:"Street Lighting",location:"Lake View Road",description:"The streetlight near the bus stop is not turning on after sunset.",reporter:"Community member",status:"In Progress",createdAt:"2026-12-18T10:30:00.000Z"},
  {id:"CT-1023",title:"Pothole on main road",category:"Road & Potholes",location:"Market Street",description:"A large pothole is making it difficult for two-wheelers to pass safely.",reporter:"Community member",status:"Submitted",createdAt:"2026-12-17T08:15:00.000Z"},
  {id:"CT-1022",title:"Garbage collection needed",category:"Garbage & Sanitation",location:"Green Park Entrance",description:"Waste has been left near the public park entrance.",reporter:"Community member",status:"Resolved",createdAt:"2026-12-14T06:00:00.000Z"}
];

const $ = (selector) => document.querySelector(selector);
const form = $("#report-form");
const reportsList = $("#reports-list");
let reports = loadReports();

function loadReports() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : sampleReports;
  } catch (error) {
    console.warn("Could not read saved reports:", error);
    return sampleReports;
  }
}

function saveReports() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  } catch (error) {
    $("#form-message").textContent = "Could not save in this browser. Check your browser storage settings.";
  }
}

function makeId() {
  const highest = reports.reduce((max, report) => {
    const number = Number(report.id.split("-")[1]) || 1000;
    return Math.max(max, number);
  }, 1000);
  return `CT-${highest + 1}`;
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-IN", {day:"numeric", month:"short", year:"numeric"}).format(new Date(dateString));
}

function statusClass(status) {
  return status.toLowerCase().replaceAll(" ", "-");
}

function updateStats() {
  $("#stat-total").textContent = reports.length;
  $("#stat-progress").textContent = reports.filter(r => r.status === "In Progress").length;
  $("#stat-resolved").textContent = reports.filter(r => r.status === "Resolved").length;
}

function renderReports() {
  const search = $("#search-input").value.trim().toLowerCase();
  const category = $("#category-filter").value;
  const status = $("#status-filter").value;

  const filtered = reports.filter(report => {
    const searchable = `${report.id} ${report.title} ${report.location} ${report.description}`.toLowerCase();
    return searchable.includes(search) &&
      (!category || report.category === category) &&
      (!status || report.status === status);
  });

  reportsList.replaceChildren();
  $("#empty-state").hidden = filtered.length !== 0;

  filtered.forEach(report => {
    const card = document.createElement("article");
    card.className = "report-card";

    const top = document.createElement("div");
    top.className = "report-card-top";
    const id = document.createElement("span");
    id.className = "report-id";
    id.textContent = report.id;
    const statusBadge = document.createElement("span");
    statusBadge.className = `status-tag status-${statusClass(report.status)}`;
    statusBadge.textContent = report.status;
    top.append(id, statusBadge);

    const title = document.createElement("h3");
    title.textContent = report.title;
    const description = document.createElement("p");
    description.textContent = report.description;
    const meta = document.createElement("div");
    meta.className = "report-meta";
    const location = document.createElement("span");
    location.textContent = `⌖ ${report.location}`;
    const date = document.createElement("span");
    date.textContent = formatDate(report.createdAt);
    const categoryTag = document.createElement("span");
    categoryTag.className = "category-tag";
    categoryTag.textContent = report.category;
    meta.append(location, date);
    card.append(top, title, description, categoryTag, meta);
    reportsList.append(card);
  });
  updateStats();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const newReport = {
    id: makeId(),
    title: data.get("title").trim(),
    category: data.get("category"),
    location: data.get("location").trim(),
    description: data.get("description").trim(),
    reporter: data.get("reporter").trim() || "Community member",
    email: data.get("email").trim(),
    status: "Submitted",
    createdAt: new Date().toISOString()
  };

  reports.unshift(newReport);
  saveReports();
  renderReports();
  form.reset();
  $("#form-message").textContent = `Thank you! Your report was submitted. Your tracking ID is ${newReport.id}.`;
  $("#reports").scrollIntoView({behavior:"smooth"});
});

$("#search-input").addEventListener("input", renderReports);
$("#category-filter").addEventListener("change", renderReports);
$("#status-filter").addEventListener("change", renderReports);
$("#year").textContent = new Date().getFullYear();

renderReports();
