console.log("Hi,you opened console");
function explorevariables(){
    let name="campus canteen";
    const price=50;
    var canteen = "Campus Canteen";
    console.log("Using var:", canteen);
    console.log("canteen name:",name);
    console.log("food price:",price);
document.getElementById("variableoutput").innerHTML=
"name:"+name+"<br>price:Rs"+price;
}
document.getElementById("variablebtn").addEventListener("click",explorevariables);
function greetuser(){
    let message="welcome"
    console.log("function executed");
    console.log("message:",message);
    document.getElementById("functionoutput").textContent=message;
}
document.getElementById("functionbtn").addEventListener("click",greetuser);
document.getElementById("eventBtn").addEventListener("click", function() {
    console.log("click event occured")
    document.getElementById("eventOutput").textContent =
        "Button clicked successfully!";
});
document.getElementById("nameInput").addEventListener("input", function() {
    let name = this.value;
    console.log("entered name:",name)

    document.getElementById("triggerOutput").textContent =
        `Hello, ${name}!`;
});
document.getElementById("alertBtn").addEventListener("click", function() {
    console.log("alert btn clicked");
    alert("Welcome to Campus Canteen!");
});

document.getElementById("confirmBtn").addEventListener("click", function() {
    console.log("confirm clicked");
    let result = confirm("Do you want to continue?");

    document.getElementById("popupOutput").textContent =
        result ? "You selected OK!" : "You selected Cancel!";
});

document.getElementById("promptBtn").addEventListener("click", function() {
    let name = prompt("Enter your name:");
    console.log("customer name:",name);
    document.getElementById("popupOutput").textContent =
        name ? `Welcome, ${name}!` : "You cancelled or entered no name.";
});
let cart = [];
let total = 0;

document.querySelectorAll(".addBtn").forEach(function(button) {
    button.addEventListener("click", function() {
        let name = this.dataset.name;
        let price = Number(this.dataset.price);

        cart.push(name);
        total += price;
        let gst = total * 0.05;
        let finalTotal = total + gst;
        console.log(name);
        console.log(price);
        console.log(total);
        document.getElementById("cartCount").textContent =
            `Items: ${cart.length}`;

        document.getElementById("cartTotal").textContent =
        `Total: ₹${total} | GST: ₹${gst.toFixed(2)} | Final: ₹${finalTotal.toFixed(2)}`;

        let item = document.createElement("li");
        item.textContent = `${name} - ₹${price}`;

        document.getElementById("cartItems").appendChild(item);
    });
});
document.getElementById("orderBtn").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter your name!");
        return;
    }

    let result = confirm("Do you want to confirm your order?");

    if (result) {
        alert(`Thank you ${customerName}! Your order is successful.`);

        cart = [];
        total = 0;

        document.getElementById("cartCount").textContent = "Items: 0";
        document.getElementById("cartTotal").textContent = "Total: ₹0";
        document.getElementById("cartItems").innerHTML = "";
    }
});
var typewriter = new Typewriter('#typewriter', {
    loop: true,
    delay: 75
});

typewriter
    .typeString('Welcome to RGUKT Canteen!')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Order Your Favourite Food!')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Fresh Food, Happy Campus!')
    .pauseFor(1500)
    .deleteAll()
    .start();
    particlesJS("particles-js", {
    particles: {
        number: {
            value: 50
        },
        color: {
            value: "#D98C60"
        },
        shape: {
            type: "circle"
        },
        opacity: {
            value: 0.5
        },
        size: {
            value: 4
        },
        move: {
            enable: true,
            speed: 2
        }
    }
});
const foodcards=document.querySelectorAll(".food-item");
VanillaTilt.init(foodcards,{
    max:15,
    speed:400,
    glare:true,
    "max-glare":0.3
});