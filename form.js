// ===============================
// SIDEBAR TOGGLE
// ===============================
const menuIcon = document.getElementById("sidebar");
const aside = document.querySelector(".aside");
const closeIcon = document.getElementById("close");

menuIcon.addEventListener("click", () => {
    aside.style.display = "block";
});

closeIcon.addEventListener("click", () => {
    aside.style.display = "none";
});



const form = document.querySelector(".form");

const priorityButtons = document.querySelectorAll(".priority button");

priorityButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
    });
});

form.addEventListener("submit", function (e) {
    e.preventDefault();


    const taskTitle = document.getElementById("task").value;
    const description = document.getElementById("textarea").value;
    const dueDate = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const project = document.getElementById("projects").value;


    console.log("Task Title:", taskTitle);
    console.log("Description:", description);
    console.log("Due Date:", dueDate);
    console.log("Time:", time);
    console.log("Project:", project);
});
