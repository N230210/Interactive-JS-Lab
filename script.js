function explorevariables(){
    let name="campus canteen";
    const price=50;
document.getElementById("variableoutput").innerHTML=
"name:"+name+"<br>price:Rs"+price;
}
document.getElementById("variablebtn").addEventListener("click",explorevariables);
function greetuser(){
    let message="welcome"
    document.getElementById("functionoutput").textContent=message;
}
document.getElementById("functionbtn").addEventListener("click",greetuser);
document.getElementById("eventBtn").addEventListener("click", function() {
    document.getElementById("eventOutput").textContent =
        "Button clicked successfully!";
});
document.getElementById("nameInput").addEventListener("input", function() {
    let name = this.value;

    document.getElementById("triggerOutput").textContent =
        `Hello, ${name}!`;
});
document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Welcome to Campus Canteen!");
});

document.getElementById("confirmBtn").addEventListener("click", function() {
    let result = confirm("Do you want to continue?");

    document.getElementById("popupOutput").textContent =
        result ? "You selected OK!" : "You selected Cancel!";
});

document.getElementById("promptBtn").addEventListener("click", function() {
    let name = prompt("Enter your name:");

    document.getElementById("popupOutput").textContent =
        name ? `Welcome, ${name}!` : "You cancelled or entered no name.";
});