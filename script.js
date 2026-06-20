function saveName() {
    let name = document.getElementById("studentName").value;

    if (name == "") {
        document.getElementById("welcomeMessage").innerHTML = "Please enter your name.";
        document.getElementById("welcomeMessage").style.color = "red";
    } else {
        localStorage.setItem("studentName", name);
        document.getElementById("welcomeMessage").innerHTML = "Welcome, " + name;
        document.getElementById("welcomeMessage").style.color = "green";
    }
}

function showSavedName() {
    let savedName = localStorage.getItem("studentName");

    if (savedName != null) {
        document.getElementById("welcomeMessage").innerHTML = "Welcome, " + savedName;
        document.getElementById("welcomeMessage").style.color = "green";
    }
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

        document.getElementById("assignmentPreview").innerHTML =
            "<h3>Assignment Added Successfully</h3>" +
            "<p><b>Title:</b> " + title + "</p>" +
            "<p><b>Subject:</b> " + subject + "</p>" +
            "<p><b>Due Date:</b> " + dueDate + "</p>" +
            "<p><b>Status:</b> " + status + "</p>" +
            "<p><b>Description:</b> " + description + "</p>";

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
        document.getElementById("assignmentPreview").innerHTML =
            "<h3>Saved Assignment</h3>" +
            "<p><b>Title:</b> " + title + "</p>" +
            "<p><b>Subject:</b> " + subject + "</p>" +
            "<p><b>Due Date:</b> " + dueDate + "</p>" +
            "<p><b>Status:</b> " + status + "</p>" +
            "<p><b>Description:</b> " + description + "</p>";
    }
}

showSavedName();
showSavedAssignment();