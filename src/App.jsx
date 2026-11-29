import { useEffect, useState } from "react";
import { getTickets, updateTicketStatus } from "./services/mockApi";
import "./App.css";

const filters = ["All tickets", "Open", "In progress", "Resolved"];

function App() {
  const [tickets, setTickets] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All tickets");
  const [loading, setLoading] = useState(true);

  const [draftStatuses, setDraftStatuses] = useState({});
  const [savingIds, setSavingIds] = useState([]);
  const [saveErrors, setSaveErrors] = useState({});
  const [saveSuccess, setSaveSuccess] = useState({});

  // Fetch tickets when the app loads
  useEffect(() => {
    async function loadTickets() {
      try {
        const data = await getTickets();
        setTickets(data);
      } catch (error) {
        console.error("Failed to load tickets:", error);
      } finally {
        setLoading(false);
      }
    }

    loadTickets();
  }, []);

  // Filter tickets based on the selected status
  const filteredTickets =
    activeFilter === "All tickets"
      ? tickets
      : tickets.filter((ticket) => ticket.status === activeFilter);

  // Ticket statistics
  const openCount = tickets.filter((ticket) => ticket.status === "Open").length;

  const progressCount = tickets.filter(
    (ticket) => ticket.status === "In progress",
  ).length;

  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === "Resolved",
  ).length;

  // Handle dropdown status selection
  function handleStatusChange(ticketId, newStatus) {
    setDraftStatuses((current) => ({
      ...current,
      [ticketId]: newStatus,
    }));

    setSaveErrors((current) => ({
      ...current,
      [ticketId]: "",
    }));

    setSaveSuccess((current) => ({
      ...current,
      [ticketId]: false,
    }));
  }

  // Save the selected status
  async function handleSave(ticketId) {
    const ticket = tickets.find((item) => item.id === ticketId);

    if (!ticket) return;

    const newStatus = draftStatuses[ticketId] ?? ticket.status;

    if (newStatus === ticket.status) return;

    // Prevent duplicate save requests
    if (savingIds.includes(ticketId)) return;

    setSavingIds((current) => [...current, ticketId]);

    setSaveErrors((current) => ({
      ...current,
      [ticketId]: "",
    }));

    setSaveSuccess((current) => ({
      ...current,
      [ticketId]: false,
    }));

    try {
      const updatedTicket = await updateTicketStatus(ticketId, newStatus);

      // Update UI only after successful API response
      setTickets((currentTickets) =>
        currentTickets.map((item) =>
          item.id === ticketId ? updatedTicket : item,
        ),
      );

      // Remove the draft after successful save
      setDraftStatuses((current) => {
        const updated = { ...current };
        delete updated[ticketId];
        return updated;
      });

      setSaveSuccess((current) => ({
        ...current,
        [ticketId]: true,
      }));
    } catch (error) {
      // Preserve the previously saved status
      setSaveErrors((current) => ({
        ...current,
        [ticketId]: error.message,
      }));
    } finally {
      setSavingIds((current) => current.filter((id) => id !== ticketId));
    }
  }

  // Convert status to a CSS class
  function getStatusClass(status) {
    return status.toLowerCase().replace(" ", "-");
  }

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>Supportly</span>
        </div>

        <div className="sidebar-section-label">WORKSPACE</div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <button className="nav-item active" type="button">
            <span className="nav-icon">▤</span>
            Tickets
          </button>

          <button className="nav-item" type="button">
            <span className="nav-icon">◷</span>
            Activity
          </button>

          <button className="nav-item" type="button">
            <span className="nav-icon">⚙</span>
            Settings
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="profile-avatar">BY</div>

            <div className="profile-info">
              <strong>Badal Yadav</strong>
              <span>Support Admin</span>
            </div>

            <span className="profile-menu">···</span>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> Support <span>/</span>{" "}
            <strong>Tickets</strong>
          </div>

          <div className="topbar-right">
            <span className="online-dot"></span>
            <span className="system-status">All systems operational</span>
            <div className="top-avatar">BY</div>
          </div>
        </header>

        <section className="dashboard">
          {/* Page heading */}
          <div className="page-heading">
            <div>
              <span className="eyebrow">SUPPORT CENTER</span>
              <h1>Support tickets</h1>
              <p>Manage customer requests and keep things running smoothly.</p>
            </div>
          </div>

          {/* Statistics */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total tickets</span>
                <span className="stat-icon total-icon">▤</span>
              </div>
              <h2>{tickets.length}</h2>
              <span className="stat-description">All customer requests</span>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Open</span>
                <span className="stat-icon open-icon">◉</span>
              </div>
              <h2>{openCount}</h2>
              <span className="stat-description">Awaiting attention</span>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>In progress</span>
                <span className="stat-icon progress-icon">◷</span>
              </div>
              <h2>{progressCount}</h2>
              <span className="stat-description">
                Currently being worked on
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Resolved</span>
                <span className="stat-icon resolved-icon">✓</span>
              </div>
              <h2>{resolvedCount}</h2>
              <span className="stat-description">Successfully completed</span>
            </div>
          </div>

          {/* Tickets section */}
          <section className="ticket-panel">
            <div className="ticket-panel-header">
              <div>
                <h2>All requests</h2>
                <p>View and manage incoming customer tickets.</p>
              </div>

              <div className="ticket-count">
                {loading ? "Loading..." : `${filteredTickets.length} tickets`}
              </div>
            </div>

            {/* Filters */}
            <div className="filter-bar">
              <div
                className="filter-tabs"
                role="group"
                aria-label="Filter tickets by status"
              >
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={`filter-tab ${
                      activeFilter === filter ? "selected" : ""
                    }`}
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={activeFilter === filter}
                  >
                    {filter}

                    {filter === "All tickets" && (
                      <span className="tab-count">{tickets.length}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Ticket list */}
            <div className="ticket-list">
              {loading ? (
                <div className="empty-state" role="status">
                  <div className="empty-icon">◷</div>
                  <h3>Loading tickets...</h3>
                  <p>Please wait while we fetch your requests.</p>
                </div>
              ) : filteredTickets.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">▤</div>
                  <h3>No tickets found</h3>
                  <p>There are no tickets in this status right now.</p>
                </div>
              ) : (
                filteredTickets.map((ticket) => {
                  const isSaving = savingIds.includes(ticket.id);
                  const hasError = Boolean(saveErrors[ticket.id]);

                  const hasDraft =
                    draftStatuses[ticket.id] !== undefined &&
                    draftStatuses[ticket.id] !== ticket.status;

                  return (
                    <article className="ticket-row" key={ticket.id}>
                      <div className="ticket-main">
                        <div className="ticket-id">#{ticket.id}</div>

                        <div className="ticket-details">
                          <h3>{ticket.title}</h3>

                          <div className="ticket-meta">
                            <div className="customer-avatar">
                              {ticket.initials}
                            </div>

                            <span>{ticket.customer}</span>
                            <span className="meta-divider">·</span>
                            <span>{ticket.date}</span>
                          </div>
                        </div>
                      </div>

                      <div className="ticket-actions">
                        <span
                          className={`priority ${ticket.priority.toLowerCase()}`}
                        >
                          <span className="priority-dot"></span>
                          {ticket.priority}
                        </span>

                        {/* Persisted status */}
                        <span
                          className={`status-badge ${getStatusClass(ticket.status)}`}
                        >
                          {ticket.status}
                        </span>

                        {/* Editable draft status */}
                        <select
                          className="status-select"
                          value={draftStatuses[ticket.id] ?? ticket.status}
                          onChange={(event) =>
                            handleStatusChange(ticket.id, event.target.value)
                          }
                          disabled={isSaving}
                          aria-label={`Change status for ticket ${ticket.id}`}
                        >
                          <option value="Open">Open</option>
                          <option value="In progress">In progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>

                        {/* Save button */}
                        {hasDraft && !hasError && (
                          <button
                            type="button"
                            className="save-button"
                            onClick={() => handleSave(ticket.id)}
                            disabled={isSaving}
                          >
                            {isSaving ? "Saving..." : "Save"}
                          </button>
                        )}

                        {/* Retry button */}
                        {hasError && (
                          <button
                            type="button"
                            className="retry-button"
                            onClick={() => handleSave(ticket.id)}
                            disabled={isSaving}
                          >
                            {isSaving ? "Retrying..." : "Retry"}
                          </button>
                        )}
                      </div>

                      {/* Error message */}
                      {hasError && (
                        <div className="save-feedback error" role="alert">
                          <span>⚠ {saveErrors[ticket.id]}</span>

                          <span>
                            Saved status is still{" "}
                            <strong>{ticket.status}</strong>.
                          </span>
                        </div>
                      )}

                      {/* Success message */}
                      {saveSuccess[ticket.id] && (
                        <div className="save-feedback success" role="status">
                          ✓ Ticket status saved successfully.
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </section>

          {/* Footer */}
          <footer className="dashboard-footer">
            <span>Supportly Workspace</span>
            <span>Built for better customer support.</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
