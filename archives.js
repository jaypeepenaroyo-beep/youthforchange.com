
/* =========================================
   SENATE ARCHIVES
========================================= */

/*
    PUBLIC DOCUMENT REPOSITORY

    Only documents approved for public release
    should be added to this collection.

    This is temporary frontend data.
    Future records must come from the secured
    administrative system and database.
*/


/* =========================================
   DOCUMENT COLLECTION
========================================= */

const archiveDocuments = [

    /*
    Example record structure for future use:

    {
        id: "DOC-001",
        title: "Sample Committee Report",
        reference: "CR-001",
        category: "committee",
        description: "Description of the document.",
        datePublished: "2026-11-13",
        documentUrl: "../assets/documents/sample-report.pdf"
    }

    Do not publish sample or unverified documents.
    */

];


/* =========================================
   CATEGORY LABELS
========================================= */

const categoryLabels = {
    committee: "Committee Report",
    bill: "Bill or Proposed Measure",
    resolution: "Senate Resolution",
    session: "Session Record",
    publication: "Official Publication"
};


/* =========================================
   ELEMENT REFERENCES
========================================= */

const archiveSearch =
    document.getElementById("archiveSearch");

const archiveCategory =
    document.getElementById("archiveCategory");

const archiveDocumentList =
    document.getElementById("archiveDocumentList");

const archiveEmptyState =
    document.getElementById("archiveEmptyState");

const archiveResultCount =
    document.getElementById("archiveResultCount");

const totalDocuments =
    document.getElementById("totalDocuments");

const totalCommitteeReports =
    document.getElementById("totalCommitteeReports");

const totalLegislativeDocuments =
    document.getElementById("totalLegislativeDocuments");

const totalSessionRecords =
    document.getElementById("totalSessionRecords");


/* =========================================
   DATE FORMATTER
========================================= */

function formatArchiveDate(dateString) {

    if (!dateString) {
        return "Not specified";
    }

    const [year, month, day] = dateString
        .split("-")
        .map(Number);

    const date = new Date(year, month - 1, day);

    if (Number.isNaN(date.getTime())) {
        return "Not specified";
    }

    return date.toLocaleDateString("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

}


/* =========================================
   UPDATE STATISTICS
========================================= */

function updateArchiveStatistics() {

    totalDocuments.textContent =
        archiveDocuments.length;

    totalCommitteeReports.textContent =
        archiveDocuments.filter(
            document => document.category === "committee"
        ).length;

    totalLegislativeDocuments.textContent =
        archiveDocuments.filter(
            document =>
                document.category === "bill" ||
                document.category === "resolution"
        ).length;

    totalSessionRecords.textContent =
        archiveDocuments.filter(
            document => document.category === "session"
        ).length;

}


/* =========================================
   FILTER DOCUMENTS
========================================= */

function filterArchiveDocuments() {

    const searchTerm =
        archiveSearch.value.trim().toLowerCase();

    const selectedCategory =
        archiveCategory.value;

    return archiveDocuments.filter(document => {

        const searchableContent = [
            document.title,
            document.reference,
            document.description,
            categoryLabels[document.category]
        ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

        const matchesSearch =
            searchableContent.includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            document.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

}


/* =========================================
   RENDER DOCUMENTS
========================================= */

function renderArchiveDocuments() {

    const filteredDocuments = filterArchiveDocuments();

    archiveDocumentList.replaceChildren();

    archiveResultCount.textContent =
        `${filteredDocuments.length} document(s)`;


    if (filteredDocuments.length === 0) {

        archiveEmptyState.hidden = false;

        if (archiveDocuments.length === 0) {

            archiveEmptyState.querySelector("h3").textContent =
                "No Documents Available";

            archiveEmptyState.querySelector("p").textContent =
                "There are currently no publicly released documents in the repository.";

        } else {

            archiveEmptyState.querySelector("h3").textContent =
                "No Matching Documents";

            archiveEmptyState.querySelector("p").textContent =
                "Try another keyword or select a different document category.";

        }

        return;

    }


    archiveEmptyState.hidden = true;


    filteredDocuments.forEach(document => {

        const card = document.createElement("article");

        card.className = "archive-document-card";


        // DOCUMENT INFORMATION

        const information = document.createElement("div");

        information.className = "document-information";


        const category = document.createElement("span");

        category.className = "document-category";

        category.textContent =
            categoryLabels[document.category] || "Official Document";


        const title = document.createElement("h3");

        title.textContent = document.title;


        const reference = document.createElement("p");

        reference.className = "document-reference";

        reference.textContent =
            `Reference: ${document.reference || "Not assigned"}`;


        const description = document.createElement("p");

        description.textContent =
            document.description || "No description available.";


        const publicationDate = document.createElement("p");

        publicationDate.textContent =
            `Date Published: ${formatArchiveDate(document.datePublished)}`;


        information.appendChild(category);
        information.appendChild(title);
        information.appendChild(reference);
        information.appendChild(description);
        information.appendChild(publicationDate);


        // DOCUMENT ACTION

        const actions = document.createElement("div");

        actions.className = "document-actions";


        const link = document.createElement("a");

        link.href = document.documentUrl;
        link.textContent = "View Document";

        link.target = "_blank";
        link.rel = "noopener noreferrer";

        actions.appendChild(link);


        card.appendChild(information);
        card.appendChild(actions);

        archiveDocumentList.appendChild(card);

    });

}


/* =========================================
   SEARCH AND FILTER EVENTS
========================================= */

archiveSearch.addEventListener(
    "input",
    renderArchiveDocuments
);

archiveCategory.addEventListener(
    "change",
    renderArchiveDocuments
);


/* =========================================
   INITIALIZE ARCHIVES
========================================= */

function initializeArchives() {

    updateArchiveStatistics();

    renderArchiveDocuments();

}

initializeArchives();
