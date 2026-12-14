
/* =========================================
   LEGISLATIVE TRACKING SYSTEM
========================================= */

// Legislative records will eventually come from
// the database and authorized administrative system.

const trackingRecords = [];


/* =========================================
   ELEMENT REFERENCES
========================================= */

const trackingForm = document.getElementById("trackingForm");
const trackingSearch = document.getElementById("trackingSearch");

const trackingMessage = document.getElementById("trackingMessage");
const trackingResult = document.getElementById("trackingResult");
const trackingEmpty = document.getElementById("trackingEmpty");

const resultTitle = document.getElementById("resultTitle");
const resultNumber = document.getElementById("resultNumber");
const resultStatus = document.getElementById("resultStatus");

const resultAuthor = document.getElementById("resultAuthor");
const resultDate = document.getElementById("resultDate");

const timeline = document.getElementById("timeline");


/* =========================================
   SEARCH FUNCTION
========================================= */

trackingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const searchTerm = trackingSearch.value.trim().toLowerCase();

    if (!searchTerm) {
        showMessage("Please enter a bill number or title.");
        return;
    }

    const matchedRecord = trackingRecords.find(record => {

        const billNumber = record.number.toLowerCase();
        const billTitle = record.title.toLowerCase();

        return (
            billNumber.includes(searchTerm) ||
            billTitle.includes(searchTerm)
        );

    });

    if (!matchedRecord) {

        trackingResult.hidden = true;
        trackingEmpty.hidden = false;

        showMessage(
            "No matching legislative record was found."
        );

        return;
    }

    displayRecord(matchedRecord);

});


/* =========================================
   DISPLAY RECORD
========================================= */

function displayRecord(record) {

    trackingResult.hidden = false;
    trackingEmpty.hidden = true;

    trackingMessage.textContent =
        "Legislative record successfully retrieved.";

    resultTitle.textContent = record.title;
    resultNumber.textContent = record.number;

    resultStatus.textContent = record.status;

    resultAuthor.textContent = record.author;
    resultDate.textContent = record.dateFiled;

    displayTimeline(record.history);

}


/* =========================================
   DISPLAY LEGISLATIVE HISTORY
========================================= */

function displayTimeline(history) {

    timeline.replaceChildren();

    if (!history || history.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "No verified legislative history has been published.";

        timeline.appendChild(message);

        return;
    }

    history.forEach(item => {

        const timelineItem = document.createElement("div");
        timelineItem.className = "timeline-item";

        const heading = document.createElement("h4");
        heading.textContent = item.action;

        const date = document.createElement("time");
        date.textContent = item.date;

        const description = document.createElement("p");
        description.textContent = item.description;

        timelineItem.appendChild(heading);
        timelineItem.appendChild(date);
        timelineItem.appendChild(description);

        timeline.appendChild(timelineItem);

    });

}


/* =========================================
   SEARCH MESSAGE
========================================= */

function showMessage(message) {

    trackingMessage.textContent = message;

}


/* =========================================
   INITIAL PAGE STATE
========================================= */

trackingResult.hidden = true;
trackingEmpty.hidden = false;

