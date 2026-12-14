
/*
    YFC SENATE
    LEGISLATIVE INFORMATION SYSTEM

    Demonstration data only.
    These records are NOT official legislation.
*/

const legislativeRecords = [];

const tableBody = document.getElementById("legislationTableBody");
const searchInput = document.getElementById("billSearch");
const statusFilter = document.getElementById("statusFilter");
const totalBills = document.getElementById("totalBills");
const emptyState = document.getElementById("emptyState");

function getStatusClass(status) {
    const statusClasses = {
        "Filed": "status-filed",
        "Under Review": "status-review",
        "For Deliberation": "status-deliberation",
        "Approved": "status-approved",
        "Rejected": "status-rejected",
        "Withdrawn": "status-withdrawn"
    };

    return statusClasses[status] || "status-filed";
}

function renderLegislativeRecords() {

    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedStatus = statusFilter.value;

    const filteredRecords = legislativeRecords.filter(record => {

        const matchesSearch =
            record.number.toLowerCase().includes(searchTerm) ||
            record.title.toLowerCase().includes(searchTerm) ||
            record.author.toLowerCase().includes(searchTerm);

        const matchesStatus =
            selectedStatus === "all" ||
            record.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    tableBody.innerHTML = "";

    totalBills.textContent = legislativeRecords.length;

    filteredRecords.forEach(record => {

        const row = document.createElement("tr");

        const numberCell = document.createElement("td");
        numberCell.className = "bill-number";
        numberCell.textContent = record.number;

        const titleCell = document.createElement("td");
        titleCell.textContent = record.title;

        const authorCell = document.createElement("td");
        authorCell.textContent = record.author;

        const dateCell = document.createElement("td");
        dateCell.textContent = record.dateFiled;

        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");
        statusBadge.className =
            `status-label ${getStatusClass(record.status)}`;
        statusBadge.textContent = record.status;

        statusCell.appendChild(statusBadge);

        row.append(
            numberCell,
            titleCell,
            authorCell,
            dateCell,
            statusCell
        );

        tableBody.appendChild(row);
    });

    emptyState.style.display =
        filteredRecords.length === 0 ? "block" : "none";
}

searchInput.addEventListener("input", renderLegislativeRecords);
statusFilter.addEventListener("change", renderLegislativeRecords);

renderLegislativeRecords();
