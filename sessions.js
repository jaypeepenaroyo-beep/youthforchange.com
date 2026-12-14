
/* =========================================
   SENATE SESSION CALENDAR
========================================= */

/*
    These records are currently empty.

    Future records should come from the secured
    administrative system and be verified by
    authorized Senate Secretariat personnel.

    Date format: YYYY-MM-DD
*/

const senateSessions = [];

const sessionAgendas = [];

const sessionNotices = [];


/* =========================================
   ELEMENT REFERENCES
========================================= */

const calendarMonth = document.getElementById("calendarMonth");
const calendarDays = document.getElementById("calendarDays");

const previousMonthButton = document.getElementById("previousMonth");
const nextMonthButton = document.getElementById("nextMonth");

const upcomingSessionsContainer =
    document.getElementById("upcomingSessions");

const selectedSessionSection =
    document.getElementById("selectedSession");

const selectedSessionTitle =
    document.getElementById("selectedSessionTitle");

const selectedSessionDate =
    document.getElementById("selectedSessionDate");

const selectedSessionTime =
    document.getElementById("selectedSessionTime");

const selectedSessionVenue =
    document.getElementById("selectedSessionVenue");

const selectedSessionAgenda =
    document.getElementById("selectedSessionAgenda");

const publishedAgendasContainer =
    document.getElementById("publishedAgendas");

const sessionNoticesContainer =
    document.getElementById("sessionNotices");


/* =========================================
   CALENDAR STATE
========================================= */

const today = new Date();

let displayedYear = today.getFullYear();
let displayedMonth = today.getMonth();


/* =========================================
   DATE HELPERS
========================================= */

function parseLocalDate(dateString) {

    const [year, month, day] = dateString
        .split("-")
        .map(Number);

    return new Date(year, month - 1, day);

}


function formatDate(dateString) {

    return parseLocalDate(dateString).toLocaleDateString(
        "en-PH",
        {
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );

}


function isSameDate(dateString, year, month, day) {

    const date = parseLocalDate(dateString);

    return (
        date.getFullYear() === year &&
        date.getMonth() === month &&
        date.getDate() === day
    );

}


/* =========================================
   RENDER CALENDAR
========================================= */

function renderCalendar() {

    calendarDays.replaceChildren();

    const firstDay = new Date(
        displayedYear,
        displayedMonth,
        1
    ).getDay();

    const daysInMonth = new Date(
        displayedYear,
        displayedMonth + 1,
        0
    ).getDate();

    calendarMonth.textContent = new Date(
        displayedYear,
        displayedMonth,
        1
    ).toLocaleDateString("en-PH", {
        month: "long",
        year: "numeric"
    });


    // Empty cells before the first day.

    for (let i = 0; i < firstDay; i++) {

        const emptyCell = document.createElement("div");

        emptyCell.className = "calendar-day empty";
        emptyCell.setAttribute("aria-hidden", "true");

        calendarDays.appendChild(emptyCell);

    }


    // Calendar dates.

    for (let day = 1; day <= daysInMonth; day++) {

        const cell = document.createElement("div");

        cell.className = "calendar-day";

        const isToday =
            day === today.getDate() &&
            displayedMonth === today.getMonth() &&
            displayedYear === today.getFullYear();

        if (isToday) {
            cell.classList.add("today");
        }


        const dayNumber = document.createElement("span");

        dayNumber.className = "day-number";
        dayNumber.textContent = day;

        cell.appendChild(dayNumber);


        // Find sessions scheduled on this date.

        const sessionsOnDate = senateSessions.filter(session =>
            isSameDate(
                session.date,
                displayedYear,
                displayedMonth,
                day
            )
        );


        if (sessionsOnDate.length > 0) {

            cell.classList.add("has-session");

            const indicator = document.createElement("span");

            indicator.className = "session-indicator";
            indicator.textContent = "SESSION";

            cell.appendChild(indicator);

            cell.tabIndex = 0;
            cell.setAttribute("role", "button");

            cell.setAttribute(
                "aria-label",
                `${day} ${calendarMonth.textContent}: ${sessionsOnDate.length} scheduled session(s)`
            );

            cell.addEventListener("click", () => {
                displaySession(sessionsOnDate[0]);
            });

            cell.addEventListener("keydown", event => {

                if (event.key === "Enter" || event.key === " ") {

                    event.preventDefault();

                    displaySession(sessionsOnDate[0]);

                }

            });

        }

        calendarDays.appendChild(cell);

    }

}


/* =========================================
   DISPLAY SELECTED SESSION
========================================= */

function displaySession(session) {

    selectedSessionSection.hidden = false;

    selectedSessionTitle.textContent = session.title;

    selectedSessionDate.textContent =
        formatDate(session.date);

    selectedSessionTime.textContent =
        session.time || "Not specified";

    selectedSessionVenue.textContent =
        session.venue || "Not specified";

    selectedSessionAgenda.replaceChildren();

    if (!session.agenda || session.agenda.length === 0) {

        const item = document.createElement("li");

        item.textContent =
            "No agenda has been published for this session.";

        selectedSessionAgenda.appendChild(item);

    } else {

        session.agenda.forEach(topic => {

            const item = document.createElement("li");

            item.textContent = topic;

            selectedSessionAgenda.appendChild(item);

        });

    }

    selectedSessionSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =========================================
   UPCOMING SESSIONS
========================================= */

function renderUpcomingSessions() {

    upcomingSessionsContainer.replaceChildren();

    const currentDate = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const upcoming = senateSessions
        .filter(session => parseLocalDate(session.date) >= currentDate)
        .sort((a, b) => a.date.localeCompare(b.date));

    if (upcoming.length === 0) {

        showEmptyMessage(
            upcomingSessionsContainer,
            "No upcoming sessions have been published."
        );

        return;

    }

    upcoming.forEach(session => {

        const card = document.createElement("article");

        card.className = "upcoming-session-card";

        const title = document.createElement("h3");
        title.textContent = session.title;

        const date = document.createElement("p");
        date.textContent = `Date: ${formatDate(session.date)}`;

        const time = document.createElement("p");
        time.textContent = `Time: ${session.time || "Not specified"}`;

        const venue = document.createElement("p");
        venue.textContent = `Venue: ${session.venue || "Not specified"}`;

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = "View Session Details";

        button.addEventListener("click", () => {
            displaySession(session);
        });

        card.appendChild(title);
        card.appendChild(date);
        card.appendChild(time);
        card.appendChild(venue);
        card.appendChild(button);

        upcomingSessionsContainer.appendChild(card);

    });

}


/* =========================================
   PUBLISHED AGENDAS
========================================= */

function renderPublishedAgendas() {

    publishedAgendasContainer.replaceChildren();

    if (sessionAgendas.length === 0) {

        showEmptyMessage(
            publishedAgendasContainer,
            "No session agendas have been published."
        );

        return;

    }

    sessionAgendas.forEach(agenda => {

        const card = document.createElement("article");

        card.className = "agenda-card";

        const information = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = agenda.title;

        const date = document.createElement("p");
        date.textContent = agenda.date
            ? `Published: ${formatDate(agenda.date)}`
            : "Publication date not specified";

        information.appendChild(title);
        information.appendChild(date);

        const link = document.createElement("a");

        link.href = agenda.documentUrl;
        link.textContent = "View Agenda";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.appendChild(information);
        card.appendChild(link);

        publishedAgendasContainer.appendChild(card);

    });

}


/* =========================================
   SESSION NOTICES
========================================= */

function renderSessionNotices() {

    sessionNoticesContainer.replaceChildren();

    if (sessionNotices.length === 0) {

        showEmptyMessage(
            sessionNoticesContainer,
            "No session notices have been published."
        );

        return;

    }

    sessionNotices.forEach(notice => {

        const card = document.createElement("article");

        card.className = "session-notice-card";

        const title = document.createElement("h3");
        title.textContent = notice.title;

        const description = document.createElement("p");
        description.textContent = notice.description;

        const date = document.createElement("time");
        date.textContent = notice.date
            ? formatDate(notice.date)
            : "Publication date not specified";

        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(date);

        sessionNoticesContainer.appendChild(card);

    });

}


/* =========================================
   EMPTY MESSAGE HELPER
========================================= */

function showEmptyMessage(container, message) {

    const empty = document.createElement("div");

    empty.className = "sessions-empty";
    empty.textContent = message;

    container.appendChild(empty);

}


/* =========================================
   CALENDAR NAVIGATION
========================================= */

previousMonthButton.addEventListener("click", () => {

    displayedMonth--;

    if (displayedMonth < 0) {

        displayedMonth = 11;
        displayedYear--;

    }

    renderCalendar();

});


nextMonthButton.addEventListener("click", () => {

    displayedMonth++;

    if (displayedMonth > 11) {

        displayedMonth = 0;
        displayedYear++;

    }

    renderCalendar();

});


/* =========================================
   INITIALIZE PAGE
========================================= */

function initializeSessionsPage() {

    renderCalendar();

    renderUpcomingSessions();

    renderPublishedAgendas();

    renderSessionNotices();

}

initializeSessionsPage();
