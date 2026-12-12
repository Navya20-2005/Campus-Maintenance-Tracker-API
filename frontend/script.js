
const API = "/requests";

let allRequests = [];

const requestList = document.getElementById("requestList");
const requestForm = document.getElementById("requestForm");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const toast = document.getElementById("toast");

// Show messages
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Load requests from Flask API
async function loadRequests() {
    requestList.innerHTML =
        '<tr><td colspan="5" class="empty-message">Loading requests...</td></tr>';

    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Could not load requests");
        }

        allRequests = await response.json();

        displayRequests();
        updateStats();

    } catch (error) {
        requestList.innerHTML =
            '<tr><td colspan="5" class="empty-message">Unable to load requests. Check your backend.</td></tr>';

        showToast("Could not connect to server.");
    }
}

// Display all requests
function displayRequests() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedStatus = statusFilter.value;

    const filteredRequests = allRequests.filter(request => {

        const matchesSearch =
            String(request.location).toLowerCase().includes(searchText) ||
            String(request.description).toLowerCase().includes(searchText) ||
            String(request.request_id).includes(searchText);

        const matchesStatus =
            selectedStatus === "all" ||
            request.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    document.getElementById("resultCount").textContent =
        `Showing ${filteredRequests.length} requests`;

    requestList.innerHTML = "";

    if (filteredRequests.length === 0) {
        requestList.innerHTML =
            '<tr><td colspan="5" class="empty-message">No requests found.</td></tr>';
        return;
    }

    filteredRequests.forEach(request => {

        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = "#" + request.request_id;

        const locationCell = document.createElement("td");
        locationCell.textContent = request.location;

        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = request.description;

        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");

        statusBadge.className = "status status-" + request.status;
        statusBadge.textContent = formatStatus(request.status);

        statusCell.appendChild(statusBadge);

        // Status update dropdown
        const updateCell = document.createElement("td");
        const select = document.createElement("select");

        select.className = "update-select";

        const options = [
            { value: "open", text: "Open" },
            { value: "in_progress", text: "In Progress" },
            { value: "resolved", text: "Resolved" }
        ];

        options.forEach(option => {
            const optionElement = document.createElement("option");

            optionElement.value = option.value;
            optionElement.textContent = option.text;

            if (request.status === option.value) {
                optionElement.selected = true;
            }

            select.appendChild(optionElement);
        });

        select.addEventListener("change", () => {
            updateStatus(request.request_id, select.value);
        });

        updateCell.appendChild(select);

        row.append(
            idCell,
            locationCell,
            descriptionCell,
            statusCell,
            updateCell
        );

        requestList.appendChild(row);
    });
}

// Convert status into readable text
function formatStatus(status) {
    if (status === "in_progress") {
        return "In Progress";
    }

    return status.charAt(0).toUpperCase() + status.slice(1);
}

// Update dashboard counts
function updateStats() {
    document.getElementById("total").textContent =
        allRequests.length;

    document.getElementById("open").textContent =
        allRequests.filter(r => r.status === "open").length;

    document.getElementById("progress").textContent =
        allRequests.filter(r => r.status === "in_progress").length;

    document.getElementById("resolved").textContent =
        allRequests.filter(r => r.status === "resolved").length;
}

// Submit a new request
requestForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const location = document.getElementById("location").value.trim();
    const description = document.getElementById("description").value.trim();

    if (!location || !description) {
        showToast("Please enter all details.");
        return;
    }

    const submitButton = document.getElementById("submitButton");

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    try {
        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                location: location,
                description: description
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Request submission failed");
        }

        requestForm.reset();

        showToast("Request submitted successfully!");

        await loadRequests();

        document.getElementById("requestsSection").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        showToast(error.message);

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Request";
    }
});

// Update request status
async function updateStatus(id, status) {
    try {
        const response = await fetch(`${API}/${id}/status`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                status: status
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Status update failed");
        }

        showToast("Status updated successfully!");

        await loadRequests();

    } catch (error) {
        showToast(error.message);
        await loadRequests();
    }
}

// Search
searchInput.addEventListener("input", displayRequests);

// Filter
statusFilter.addEventListener("change", displayRequests);

// Refresh
document.getElementById("refreshButton").addEventListener("click", loadRequests);

// Top report button
document.getElementById("reportButton").addEventListener("click", () => {
    document.getElementById("reportSection").scrollIntoView({
        behavior: "smooth"
    });
});

// Hero report button
document.getElementById("heroReportButton").addEventListener("click", () => {
    document.getElementById("reportSection").scrollIntoView({
        behavior: "smooth"
    });
});

// Load data when page opens
loadRequests();
