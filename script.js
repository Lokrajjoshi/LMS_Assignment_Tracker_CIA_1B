function saveName() {
    let name = document.getElementById("studentName").value;

    if (name == "") {
        document.getElementById("welcomeMessage").textContent = "Please enter your name.";
        document.getElementById("welcomeMessage").style.color = "red";
    } else {
        localStorage.setItem("studentName", name);
        document.getElementById("welcomeMessage").textContent = "Welcome, " + name;
        document.getElementById("welcomeMessage").style.color = "green";
    }
}

function showSavedName() {
    let savedName = localStorage.getItem("studentName");

    if (savedName != null) {
        document.getElementById("welcomeMessage").textContent = "Welcome, " + savedName;
        document.getElementById("welcomeMessage").style.color = "green";
    }
}

function renderAssignmentPreview(title, subject, dueDate, status, description, heading) {
    const preview = document.getElementById("assignmentPreview");
    preview.replaceChildren();

    const titleElement = document.createElement("h3");
    titleElement.textContent = heading;
    preview.appendChild(titleElement);

    [
        ["Title", title],
        ["Subject", subject],
        ["Due Date", dueDate],
        ["Status", status],
        ["Description", description]
    ].forEach(([label, value]) => {
        const paragraph = document.createElement("p");
        const labelElement = document.createElement("b");
        labelElement.textContent = label + ":";
        paragraph.append(labelElement, " " + value);
        preview.appendChild(paragraph);
    });
}

document.getElementById("assignmentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let title = document.getElementById("assignmentTitle").value;
    let subject = document.getElementById("subject").value;
    let dueDate = document.getElementById("dueDate").value;
    let status = document.getElementById("status").value;
    let description = document.getElementById("description").value;

    if (title == "") {
        alert("Please enter assignment title.");
    } else if (subject == "") {
        alert("Please select subject.");
    } else if (dueDate == "") {
        alert("Please select due date.");
    } else if (status == "") {
        alert("Please select status.");
    } else if (description == "") {
        alert("Please enter assignment description.");
    } else {
        localStorage.setItem("assignmentTitle", title);
        localStorage.setItem("assignmentSubject", subject);
        localStorage.setItem("assignmentDueDate", dueDate);
        localStorage.setItem("assignmentStatus", status);
        localStorage.setItem("assignmentDescription", description);

        renderAssignmentPreview(title, subject, dueDate, status, description, "Assignment Added Successfully");
        document.getElementById("assignmentForm").reset();
    }
});

function showSavedAssignment() {
    let title = localStorage.getItem("assignmentTitle");
    let subject = localStorage.getItem("assignmentSubject");
    let dueDate = localStorage.getItem("assignmentDueDate");
    let status = localStorage.getItem("assignmentStatus");
    let description = localStorage.getItem("assignmentDescription");

    if (title != null) {
        renderAssignmentPreview(title, subject, dueDate, status, description, "Saved Assignment");
    }
}

showSavedName();
showSavedAssignment();
