const API = "/api/v1/theatre-bookings";
let deleteTargetId = null;
const $ = (id) => document.getElementById(id);
const deleteModal = new bootstrap.Modal($("deleteModal"));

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
    const message = Object.values(data).join(" | ") || `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data;
}
function updatePreview() {
  const seats = Number($("seatsBooked").value || 0);
  const price = Number($("unitPrice").value || 0);
  $("amountPreview").textContent = `Total: ${money(seats * price)}`;
}
function clearForm() {
  $("bookingForm").reset();
  $("bookingId").value = "";
  $("saveBtn").textContent = "Save Booking";
  $("amountPreview").textContent = "Total: ₹0.00";
}
function validateForm() {
  const timePattern = /^(0[1-9]|1[0-2]):[0-5][0-9]\s?(AM|PM)$/i;
  if (!$("customerName").value.trim() || !$("movieName").value.trim()) throw new Error("Customer name and movie name are required.");
  if (!$("showDate").value || $("showDate").value < new Date().toLocaleDateString("en-CA")) throw new Error("Please select today or a future show date.");
  if (!timePattern.test($("showTime").value.trim())) throw new Error("Enter show time in hh:mm AM/PM format, e.g. 07:30 PM.");
  const seats = Number($("seatsBooked").value), price = Number($("unitPrice").value);
  if (!Number.isInteger(seats) || seats < 1 || seats > 20) throw new Error("Seats must be a whole number from 1 to 20.");
  if (!Number.isFinite(price) || price <= 0) throw new Error("Price per seat must be greater than zero.");
}
function formPayload() {
  return {
    customerName: $("customerName").value.trim(),
    movieName: $("movieName").value.trim(),
    showDate: $("showDate").value,
    showTime: $("showTime").value.trim().toUpperCase(),
    seatsBooked: Number($("seatsBooked").value),
    unitPrice: Number($("unitPrice").value)
  };
}
function renderRows(bookings) {
  $("visibleBookings").textContent = bookings.length;
  if (!bookings.length) {
    $("bookingRows").innerHTML = '<tr><td colspan="9" class="text-center text-muted py-4">No bookings found.</td></tr>';
    return;
  }
  $("bookingRows").innerHTML = bookings.map(b => `
    <tr>
      <td>${b.bookingId}</td><td>${escapeHtml(b.customerName)}</td><td>${escapeHtml(b.movieName)}</td>
      <td>${escapeHtml(b.showDate)}</td><td>${escapeHtml(b.showTime)}</td><td>${b.seatsBooked}</td>
      <td>${money(b.unitPrice)}</td><td class="fw-semibold">${money(b.totalAmount)}</td>
      <td class="text-nowrap"><button class="btn btn-sm btn-outline-primary action-btn me-1" data-edit="${b.bookingId}">Edit</button><button class="btn btn-sm btn-outline-danger action-btn" data-delete="${b.bookingId}">Cancel</button></td>
    </tr>`).join("");
}
function updateStats(bookings) {
  $("totalBookings").textContent = bookings.length;
  $("totalSeats").textContent = bookings.reduce((sum, b) => sum + Number(b.seatsBooked), 0);
  $("totalRevenue").textContent = money(bookings.reduce((sum, b) => sum + Number(b.totalAmount), 0));
}
async function loadAll() {
  try {
    const bookings = await request(API);
    renderRows(bookings);
    updateStats(bookings);
  } catch (error) { showAlert(error.message, "danger"); }
}
async function runReport() {
  const type = $("reportType").value, value = $("reportValue").value.trim();
  try {
    if (type === "all") { await loadAll(); return; }
    if (!value) throw new Error("Enter a value for the selected report.");
    const params = new URLSearchParams();
    let endpoint = "";
    if (type === "date") { endpoint = "date"; params.set("showDate", value); }
    if (type === "movie") { endpoint = "movie"; params.set("movieName", value); }
    if (type === "customer") { endpoint = "customer"; params.set("customerName", value); }
    const bookings = await request(`${API}/reports/${endpoint}?${params}`);
    renderRows(bookings);
  } catch (error) { showAlert(error.message, "danger"); }
}
$("bookingForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    validateForm();
    const id = $("bookingId").value;
    const url = id ? `${API}/${id}` : API;
    await request(url, { method: id ? "PUT" : "POST", body: JSON.stringify(formPayload()) });
    showAlert(id ? "Booking updated successfully." : "Booking created successfully.");
    clearForm();
    await loadAll();
  } catch (error) { showAlert(error.message, "danger"); }
});
$("bookingRows").addEventListener("click", async (event) => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;
  if (editId) {
    try {
      const b = await request(`${API}/${editId}`);
      $("bookingId").value = b.bookingId;
      $("customerName").value = b.customerName;
      $("movieName").value = b.movieName;
      $("showDate").value = b.showDate;
      $("showTime").value = b.showTime;
      $("seatsBooked").value = b.seatsBooked;
      $("unitPrice").value = b.unitPrice;
      $("saveBtn").textContent = "Update Booking";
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
$("filterBtn").addEventListener("click", runReport);
$("resetBtn").addEventListener("click", () => { $("reportType").value = "all"; $("reportValue").value = ""; loadAll(); });
$("refreshBtn").addEventListener("click", loadAll);
$("seatsBooked").addEventListener("input", updatePreview);
$("unitPrice").addEventListener("input", updatePreview);
$("reportType").addEventListener("change", () => {
  $("reportValue").type = $("reportType").value === "date" ? "date" : "text";
  $("reportValue").placeholder = $("reportType").value === "date" ? "Choose show date" : "Enter report value";
  $("reportValueWrap").style.visibility = $("reportType").value === "all" ? "hidden" : "visible";
});
$("reportType").dispatchEvent(new Event("change"));
loadAll();
