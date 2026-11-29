const initialTickets = [
  {
    id: 101,
    title: "Invoice PDF fails to download",
    status: "Open",
    priority: "High",
    customer: "Olivia Martin",
    initials: "OM",
    email: "olivia.m@example.com",
    date: "Nov 28, 2026",
  },
  {
    id: 102,
    title: "Update billing contact",
    status: "In progress",
    priority: "Medium",
    customer: "James Wilson",
    initials: "JW",
    email: "james.w@example.com",
    date: "Nov 28, 2026",
  },
  {
    id: 103,
    title: "Duplicate confirmation email",
    status: "Resolved",
    priority: "Low",
    customer: "Sophia Chen",
    initials: "SC",
    email: "sophia.c@example.com",
    date: "Nov 27, 2026",
  },
];

// Simulated database
let tickets = initialTickets.map((ticket) => ({ ...ticket }));

// Track failed save attempts per ticket
const saveAttempts = new Map();

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// GET tickets
export async function getTickets() {
  await delay(1000);

  return tickets.map((ticket) => ({ ...ticket }));
}

// UPDATE ticket status
export async function updateTicketStatus(ticketId, newStatus) {
  await delay(800);

  const ticket = tickets.find((item) => item.id === ticketId);

  if (!ticket) {
    throw new Error("Ticket not found.");
  }

  const attempts = (saveAttempts.get(ticketId) || 0) + 1;
  saveAttempts.set(ticketId, attempts);

  // First save attempt for each ticket fails intentionally
  if (attempts === 1) {
    throw new Error("Network error: Unable to save changes. Please try again.");
  }

  // Second attempt succeeds
  ticket.status = newStatus;

  return { ...ticket };
}
