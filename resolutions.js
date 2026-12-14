
/*
    YFC SENATE
    RESOLUTIONS REGISTRY

    Demonstration interface.
    No official resolution records are stored here yet.
*/

const resolutions = [];

const resolutionSearch =
    document.getElementById("resolutionSearch");

const resolutionStatus =
    document.getElementById("resolutionStatus");

const resolutionTableBody =
    document.getElementById("resolutionTableBody");

const totalResolutions =
    document.getElementById("totalResolutions");

const resolutionEmptyState =
    document.getElementById("resolutionEmptyState");


function getResolutionStatusClass(status) {

    const classes = {
        "Filed": "resolution-filed",
        "Under Review": "resolution-review",
        "For Deliberation": "resolution-deliberation",
        "Adopted": "resolution-adopted",
        "Rejected": "resolution-rejected",
        "Withdrawn": "resolution-withdrawn"
    };

    return classes[status] || "resolution-filed";
}


function renderResolutions() {

    const searchTerm =
        resolutionSearch.value.toLowerCase().trim();

    const selectedStatus =
        resolutionStatus.value;

    const filteredResolutions = resolutions.filter(item => {

        const matchesSearch =
            item.number.toLowerCase().includes(searchTerm) ||
            item.title.toLowerCase().includes(searchTerm) ||
            item.author.toLowerCase().includes(searchTerm);

        const matchesStatus =
            selectedStatus === "all" ||
            item.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    resolutionTableBody.innerHTML = "";

    totalResolutions.textContent = resolutions.length;

    filteredResolutions.forEach(item => {

        const row = document.createElement("tr");

        const numberCell = document.createElement("td");
        numberCell.className = "resolution-number";
        numberCell.textContent = item.number;

        const titleCell = document.createElement("td");
        titleCell.textContent = item.title;

        const authorCell = document.createElement("td");
        authorCell.textContent = item.author;

        const dateCell = document.createElement("td");
        dateCell.textContent = item.dateFiled;

        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");

        statusBadge.className =
            `resolution-status ${getResolutionStatusClass(item.status)}`;

        statusBadge.textContent = item.status;

        statusCell.appendChild(statusBadge);

        row.append(
            numberCell,
            titleCell,
            authorCell,
            dateCell,
            statusCell
        );

        resolutionTableBody.appendChild(row);
    });

    resolutionEmptyState.style.display =
        filteredResolutions.length === 0 ? "block" : "none";
}


resolutionSearch.addEventListener("input", renderResolutions);

resolutionStatus.addEventListener("change", renderResolutions);

renderResolutions();
