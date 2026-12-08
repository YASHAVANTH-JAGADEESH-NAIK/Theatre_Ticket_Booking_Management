const API = "/api/v1/theatre-bookings";
let deleteTargetId = null;
let selectedSeats = new Set();
let bookedSeats = new Set();
let allBookingsCache = [];
const $ = (id) => document.getElementById(id);

function getMovieName() {
  return $("movieName").value === "Other"
    ? $("otherMovieName").value.trim()
    : $("movieName").value.trim();
}

function syncOtherMovieField() {
  const isOther = $("movieName").value === "Other";
  $("otherMovieName").style.display = isOther ? "block" : "none";
  $("otherMovieName").required = isOther;
  if (!isOther) $("otherMovieName").value = "";
}
const deleteModal = new bootstrap.Modal($("deleteModal"));
const ticketModal = new bootstrap.Modal($("ticketModal"));
function showTicket(b) {
  const seats = (b.seatNumbers || []).slice().sort().join(", ") || "Not assigned";
  const code = `TKT-${String(b.bookingId).padStart(6, "0")}`;
  const row = (k, v) => `<div class="row-item"><span>${k}</span><span>${escapeHtml(v)}</span></div>`;
  $("ticketBody").innerHTML = `<div class="ticket"><h4>CINEMA TICKET</h4><div class="sub">Booking confirmed</div>
    ${row("Ticket No.", code)}${row("Name", b.customerName)}${row("Movie", b.movieName)}
    ${row("Date", b.showDate)}${row("Show time", b.showTime)}${row("Seats", seats)}
    ${row("No. of seats", b.seatsBooked)}${row("Price / seat", money(b.unitPrice))}
    <div class="row-item total"><span>Total paid</span><span>${money(b.totalAmount)}</span></div>
    <div class="stub">||| ${code} |||</div></div>`;
  ticketModal.show();
}
$("printTicketBtn").addEventListener("click", () => window.print());

function money(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(value || 0));
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
}
function showAlert(message, type = "success") {
  $("alertArea").innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${escapeHtml(message)}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
}
async function request(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { "Content-Type": "application/json", ...(options.headers || {}) } });
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data.message || Object.values(data).join(" | ") || `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data;
}

function seatZone(seat) {
  const row = String(seat || "").charAt(0).toUpperCase();
  if (["A", "B", "C"].includes(row)) return { key: "front", price: 150, label: "Front rows" };
  if (["D", "E", "F"].includes(row)) return { key: "middle", price: 200, label: "Middle rows" };
  if (["G", "H"].includes(row)) return { key: "balcony", price: 250, label: "Last / Balcony rows" };
  return null;
}
function syncSeatPrice() {
  const zones = [...new Set([...selectedSeats].map(seat => seatZone(seat)?.key).filter(Boolean))];
  const priceSelect = $("unitPrice");
  if (!zones.length) { priceSelect.value = ""; updatePreview(); return; }
  const zone = seatZone([...selectedSeats][0]);
  priceSelect.value = String(zone.price);
  updatePreview();
}

function updatePreview() {
  const seats = Number($("seatsBooked").value || 0);
  const price = Number($("unitPrice").value || 0);
  $("amountPreview").textContent = `Total: ${money(seats * price)}`;
  updateSeatSummary();
}
function updateSeatSummary() {
  const seats = [...selectedSeats].sort();
  $("selectedSeatsText").textContent = seats.length ? seats.join(", ") : "None selected";
  const required = Number($("seatsBooked").value || 0);
  $("seatCountStatus").textContent = `${seats.length}/${required} selected`;
  $("seatCountStatus").classList.toggle("text-danger", seats.length !== required);
  $("seatCountStatus").classList.toggle("text-success", required > 0 && seats.length === required);
}
function renderSeatMap() {
  const map = $("seatMap");
  if (!map) return;
  let markup = "";
  for (let row = 0; row < 8; row++) {
    const letter = String.fromCharCode(65 + row);
    markup += `<div class="seat-row-label">ROW ${letter}</div>`;
    for (let number = 1; number <= 10; number++) {
      const seat = `${letter}${number}`;
      const isBooked = bookedSeats.has(seat) && !selectedSeats.has(seat);
      const isSelected = selectedSeats.has(seat);
      markup += `<button type="button" class="seat ${isBooked ? "booked" : ""} ${isSelected ? "selected" : ""}" data-seat="${seat}" ${isBooked ? "disabled" : ""} aria-pressed="${isSelected}" aria-label="Seat ${seat}${isBooked ? ", booked" : isSelected ? ", selected" : ", available"}">${seat}</button>`;
    }
  }
  map.innerHTML = markup;
  updateSeatSummary();
}
async function refreshSeatAvailability() {
  const movie = getMovieName();
  const date = $("showDate").value;
  const time = $("showTime").value;
  if (!movie || !date || !time) {
    bookedSeats = new Set();
    $("seatPickerHint").textContent = "Choose a movie, date and show time to view availability.";
    renderSeatMap();
    return;
  }
  const params = new URLSearchParams({ movieName: movie, showDate: date, showTime: time });
  if ($("bookingId").value) params.set("excludeBookingId", $("bookingId").value);
  try {
    const seats = await request(`${API}/seats?${params}`);
    bookedSeats = new Set(seats || []);
    $("seatPickerHint").textContent = `${movie} · ${date} · ${time} — grey seats are already booked.`;
    // Clear any selections that have become unavailable.
    selectedSeats = new Set([...selectedSeats].filter(seat => !bookedSeats.has(seat)));
    renderSeatMap();
  } catch (error) {
    showAlert(`Could not load seat availability: ${error.message}`, "danger");
  }
}
function clearForm() {
  $("bookingForm").reset();
  syncOtherMovieField();
  $("bookingId").value = "";
  selectedSeats = new Set();
  bookedSeats = new Set();
  $("saveBtn").textContent = "Confirm booking →";
  renderSeatMap();
  updatePreview();
  $("seatPickerHint").textContent = "Choose a movie, date and show time to view availability.";
}
function validateForm() {
  const timePattern = /^(09:00 AM|12:00 PM|03:00 PM|06:00 PM|09:00 PM)$/;
  if (!$("customerName").value.trim() || !getMovieName()) throw new Error("Customer name and movie name are required.");
  if (!/^[A-Za-z0-9]+(?: [A-Za-z0-9]+)*$/.test($("customerName").value.trim())) throw new Error("Customer name may contain letters, numbers and spaces only. Special characters are not allowed.");
  if (!$("showDate").value || $("showDate").value < new Date().toLocaleDateString("en-CA")) throw new Error("Please select today or a future show date.");
  if (!timePattern.test($("showTime").value.trim())) throw new Error("Select a valid show time.");
  const seats = Number($("seatsBooked").value), price = Number($("unitPrice").value);
  if (!Number.isInteger(seats) || seats < 1 || seats > 20) throw new Error("Seats must be a whole number from 1 to 20.");
  if (selectedSeats.size !== seats) throw new Error(`Please select exactly ${seats} seats. You have selected ${selectedSeats.size}.`);
  if (!Number.isFinite(price) || price <= 0) throw new Error("Price per seat must be greater than zero.");
}
function formPayload() {
  return {
    customerName: $("customerName").value.trim(),
    movieName: getMovieName(),
    showDate: $("showDate").value,
    showTime: $("showTime").value.trim().toUpperCase(),
    seatsBooked: Number($("seatsBooked").value),
    seatNumbers: [...selectedSeats].sort(),
    unitPrice: Number($("unitPrice").value)
  };
}
function renderRows(bookings) {
  $("visibleBookings").textContent = bookings.length;
  if (!bookings.length) {
    $("bookingRows").innerHTML = '<tr><td colspan="10" class="text-center text-muted py-4">No bookings found.</td></tr>';
    return;
  }
  $("bookingRows").innerHTML = bookings.map(b => `
    <tr>
      <td>${b.bookingId}</td><td>${escapeHtml(b.customerName)}</td><td>${escapeHtml(b.movieName)}</td>
      <td>${escapeHtml(b.showDate)}</td><td>${escapeHtml(b.showTime)}</td><td>${b.seatsBooked}</td>
      <td>${escapeHtml((b.seatNumbers || []).join(", ") || "Not assigned")}</td><td>${money(b.unitPrice)}</td><td class="fw-semibold">${money(b.totalAmount)}</td>
      <td class="text-nowrap"><button class="btn btn-sm btn-outline-success action-btn me-1" data-ticket="${b.bookingId}">Ticket</button><button class="btn btn-sm btn-outline-primary action-btn me-1" data-edit="${b.bookingId}">Edit</button><button class="btn btn-sm btn-outline-danger action-btn" data-delete="${b.bookingId}">Cancel</button></td>
    </tr>`).join("");
}
function updateStats(bookings) {
  $("totalBookings").textContent = bookings.length;
  $("totalSeats").textContent = bookings.reduce((sum, b) => sum + Number(b.seatsBooked), 0);
  $("totalRevenue").textContent = money(bookings.reduce((sum, b) => sum + Number(b.totalAmount), 0));
}
function refreshReportSuggestions() {
  const type = $("reportType").value;
  const values = type === "date" ? allBookingsCache.map(b => b.showDate)
    : type === "movie" ? allBookingsCache.map(b => b.movieName)
    : type === "customer" ? allBookingsCache.map(b => b.customerName)
    : type === "time" ? allBookingsCache.map(b => b.showTime) : [];
  const uniqueValues = [...new Set(values.filter(Boolean).map(value => String(value).trim()))]
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  const select = $("reportValue");
  select.innerHTML = '<option value="">Choose a report value</option>' +
    uniqueValues.map(value => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("");
}
async function loadAll() {
  try {
    const bookings = await request(API);
    allBookingsCache = bookings || [];
    refreshReportSuggestions();
    renderRows(allBookingsCache);
    updateStats(allBookingsCache);
  } catch (error) { showAlert(error.message, "danger"); }
}
async function runReport() {
  const type = $("reportType").value, value = $("reportValue").value.trim();
  try {
    if (type === "all") { await loadAll(); return; }
    if (!value) { renderRows(allBookingsCache); return; }
    const params = new URLSearchParams();
    let endpoint = "";
    if (type === "date") { endpoint = "date"; params.set("showDate", value); }
    if (type === "movie") { endpoint = "movie"; params.set("movieName", value); }
    if (type === "customer") { endpoint = "customer"; params.set("customerName", value); }
    if (type === "time") { endpoint = "time"; params.set("showTime", value); }
    renderRows(await request(`${API}/reports/${endpoint}?${params}`));
  } catch (error) { showAlert(error.message, "danger"); }
}
$("bookingForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    validateForm();
    const id = $("bookingId").value;
    const url = id ? `${API}/${id}` : API;
    const saved = await request(url, { method: id ? "PUT" : "POST", body: JSON.stringify(formPayload()) });
    showAlert(id ? "Booking updated successfully." : `Booking confirmed! Seats: ${[...selectedSeats].sort().join(", ")}`);
    clearForm();
    await loadAll();
    if (saved && saved.bookingId) showTicket(saved);
  } catch (error) { showAlert(error.message, "danger"); }
});
$("seatMap").addEventListener("click", event => {
  const button = event.target.closest("[data-seat]");
  if (!button || button.disabled) return;
  const seat = button.dataset.seat;
  if (selectedSeats.has(seat)) selectedSeats.delete(seat);
  else {
    const required = Number($("seatsBooked").value || 0);
    if (!required) { showAlert("Enter the number of seats first.", "warning"); return; }
    if (selectedSeats.size >= required) { showAlert(`You can select only ${required} seats.`, "warning"); return; }
    if (selectedSeats.size && seatZone([...selectedSeats][0]).key !== seatZone(seat).key) { showAlert("Please select seats from the same section to apply one ticket price.", "warning"); return; }
    selectedSeats.add(seat);
  }
  renderSeatMap();
  syncSeatPrice();
});
$("bookingRows").addEventListener("click", async (event) => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;
  const ticketId = event.target.dataset.ticket;
  if (ticketId) {
    try { showTicket(await request(`${API}/${ticketId}`)); } catch (error) { showAlert(error.message, "danger"); }
  }
  if (editId) {
    try {
      const b = await request(`${API}/${editId}`);
      $("bookingId").value = b.bookingId;
      $("customerName").value = b.customerName;
      const movieSelect = $("movieName");
      const movieExists = [...movieSelect.options].some(option => option.value === b.movieName);
      movieSelect.value = movieExists ? b.movieName : "Other";
      syncOtherMovieField();
      if (!movieExists) $("otherMovieName").value = b.movieName;
      $("showDate").value = b.showDate;
      $("showTime").value = b.showTime;
      $("seatsBooked").value = b.seatsBooked;
      $("unitPrice").value = b.unitPrice;
      selectedSeats = new Set(b.seatNumbers || []);
      syncSeatPrice();
      $("saveBtn").textContent = "Update booking →";
      await refreshSeatAvailability();
      renderSeatMap();
      updatePreview();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) { showAlert(error.message, "danger"); }
  }
  if (deleteId) {
    deleteTargetId = deleteId;
    $("deleteBookingId").textContent = `#${deleteId}`;
    deleteModal.show();
  }
});
$("confirmDeleteBtn").addEventListener("click", async () => {
  try {
    await request(`${API}/${deleteTargetId}`, { method: "DELETE" });
    deleteModal.hide();
    showAlert("Booking cancelled successfully.");
    await loadAll();
  } catch (error) { showAlert(error.message, "danger"); }
});
$("newBookingBtn").addEventListener("click", () => { clearForm(); $("customerName").focus(); });
$("clearBtn").addEventListener("click", clearForm);
$("resetBtn").addEventListener("click", () => { $("reportType").value = "all"; $("reportValue").value = ""; $("reportType").dispatchEvent(new Event("change")); loadAll(); });
$("refreshBtn").addEventListener("click", loadAll);
$("seatsBooked").addEventListener("input", () => {
  const required = Number($("seatsBooked").value || 0);
  if (selectedSeats.size > required) selectedSeats = new Set([...selectedSeats].slice(0, required));
  updatePreview(); renderSeatMap();
});
$("unitPrice").addEventListener("change", updatePreview);
$("movieName").addEventListener("change", async () => {
  syncOtherMovieField();
  selectedSeats = new Set();
  await refreshSeatAvailability();
});

$("otherMovieName").addEventListener("change", async () => {
  selectedSeats = new Set();
  await refreshSeatAvailability();
});

["showDate", "showTime"].forEach(id => $(id).addEventListener("change", async () => {
  selectedSeats = new Set();
  await refreshSeatAvailability();
}));
$("reportType").addEventListener("change", () => {
  const type = $("reportType").value;
  $("reportValueWrap").style.visibility = type === "all" ? "hidden" : "visible";
  refreshReportSuggestions();
  if (type === "all") loadAll();
  else runReport();
});
$("reportValue").addEventListener("change", runReport);
$("reportType").dispatchEvent(new Event("change"));
syncOtherMovieField();
renderSeatMap();
loadAll();
