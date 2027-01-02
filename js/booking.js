// Sends each visitor to the right place to book.
// Flight Circle can't be embedded in other sites, so its routes are links.
// Google booking pages can, so those open on this page.

// Paste each item's Direct Link here (Flight Circle: Manage > Items > Web Setup).
const DIRECT_LINKS = {
  discovery: "",
  lesson: "",
  ground: "",
  review: "",
};

// Google booking pages, shown on this page. Paste the address from the embed code's src="...":
// https://calendar.google.com/calendar/appointments/schedules/...?gv=true
// A Flight Circle link for the same training takes over, so there is only one place to book.
const GOOGLE_BOOKING = {
  discovery: "",
  lesson: "",
  ground: "",
  review: "",
};

// Decides how to book based on the selected training service.
// Discovery flights can use a Flight Circle link or a Google booking page when configured.
// Otherwise, visitors contact Michael to plan their session.
function chooseRoute(service) {
  if (service === "discovery") return "direct";
  // Michael checks a new student's experience, goals and aircraft first.
  return "contact";
}

function describeRoute(route, service) {
  if (route === "direct" && DIRECT_LINKS[service]) {
    return { message: "Pick a time and pay online. You don't need an account.", label: "Choose a time", href: DIRECT_LINKS[service] };
  }
  if (route === "direct" && GOOGLE_BOOKING[service]) {
    return { message: "Pick an open time below.", label: "Open in a new tab", href: GOOGLE_BOOKING[service], calendar: GOOGLE_BOOKING[service] };
  }
  // Also covers any route whose link hasn't been added yet.
  return { message: "Get in touch first, so Michael can plan the right session with you.", label: "Contact Michael", href: "#contact" };
}

const form = document.querySelector("#booking-form");
const bookingMessage = document.querySelector("#booking-message");
const bookingLink = document.querySelector("#booking-link");
const bookingCalendar = document.querySelector("#booking-calendar");

function updateBooking() {
  const service = form.elements.service.value;
  const { message, label, href, calendar } = describeRoute(chooseRoute(service), service);

  bookingMessage.textContent = message;
  bookingLink.textContent = label;
  bookingLink.href = href;

  const external = !href.startsWith("#");
  bookingLink.target = external ? "_blank" : "";
  bookingLink.rel = external ? "noopener" : "";

  bookingCalendar.hidden = !calendar;
  if (calendar && bookingCalendar.src !== calendar) bookingCalendar.src = calendar;
}

form.addEventListener("change", updateBooking);
form.addEventListener("submit", (event) => event.preventDefault());

// "Book a lesson" links on the cards preselect that lesson.
document.querySelectorAll("[data-book]").forEach((link) => {
  link.addEventListener("click", () => {
    form.elements.service.value = link.dataset.book;
    updateBooking();
  });
});

updateBooking();
