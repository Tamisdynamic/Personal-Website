// Sends each visitor to the right place to book.
// Flight Circle can't be embedded in other sites, so every route is a link.

// Paste each item's Direct Link here (Flight Circle: Manage > Items > Web Setup).
const DIRECT_LINKS = {
  discovery: "",
  lesson: "",
  ground: "",
  review: "",
};

// Once Michael's own Flight Circle account is ready for students, set this to
// "https://www.flightcircle.com/v1/". Until then they are sent to contact him.
const FLIGHT_CIRCLE_SIGN_IN = "";

// Decides how a visitor books.
//   service: "discovery" | "lesson" | "ground" | "review"
//   visitor: "new" | "current"
// Returns one of:
//   "direct"  - pick a time and pay on Flight Circle, no account needed
//   "signIn"  - book from the full schedule with an existing Flight Circle account
//   "contact" - talk to Michael first
function chooseRoute(service, visitor) {
  if (visitor === "current") return "signIn";
  if (service === "discovery") return "direct";
  // Michael checks a new student's experience, goals and aircraft first.
  return "contact";
}

function describeRoute(route, service) {
  if (route === "direct" && DIRECT_LINKS[service]) {
    return { message: "Pick a time and pay online. You don't need an account.", label: "Choose a time", href: DIRECT_LINKS[service] };
  }
  if (route === "signIn" && FLIGHT_CIRCLE_SIGN_IN) {
    return { message: "Sign in to Flight Circle to see the schedule and reserve a time.", label: "Open the schedule", href: FLIGHT_CIRCLE_SIGN_IN };
  }
  // Also covers any route whose link hasn't been added yet.
  return { message: "Get in touch first, so Michael can plan the right session with you.", label: "Contact Michael", href: "#contact" };
}

const form = document.querySelector("#booking-form");
const bookingMessage = document.querySelector("#booking-message");
const bookingLink = document.querySelector("#booking-link");

function updateBooking() {
  const service = form.elements.service.value;
  const visitor = form.elements.visitor.value;
  const { message, label, href } = describeRoute(chooseRoute(service, visitor), service);

  bookingMessage.textContent = message;
  bookingLink.textContent = label;
  bookingLink.href = href;

  const external = !href.startsWith("#");
  bookingLink.target = external ? "_blank" : "";
  bookingLink.rel = external ? "noopener" : "";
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
