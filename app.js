const menu = [
    {
        name: "Pizza",
        price: 119.99,
        status: "Available"
    },
    {
        name: "Burger",
        price: 129.99,
        status: "Available"
    },
    {
        name: "Pasta",
        price: 49.99,
        status: "Preparing"
    },
    {
        name: "Salad",
        price: 29.99,
        status: "Available"
    },
    {
        name: "Grilled Chicken",
        price: 129.99,
        status: "Available"
    },
    {
        name: "Chocolate Cake",
        price: 59.99,
        status: "Out of Stock"
    }
];


console.log("========== FOODIE MENU ==========");

menu.forEach((food, index) => {
    console.log(
        `${index + 1}. ${food.name} - $${food.price} - ${food.status}`
    );
});

console.log("=================================");


// Filter By Status Function
function filterByStatus(status) {

    const result = menu.filter(food => food.status === status);

    console.log("====== " + status + " FOOD ======");

    result.forEach((food, index) => {
        console.log(
            `${index + 1}. ${food.name} - $${food.price}`
        );
    });

    console.log("==========================");
}


filterByStatus("Available");



// order food
function orderFood(name, price) {

    console.clear();

    console.log("========= ORDER =========");

    console.log("Food   :", name);
    console.log("Price  : $" + price);
    console.log("Status : Ordered Successfully");

    console.log("=========================");
}


let totalPrice = 0;
let count = 0;

function orderFood(foodName, price) {
    count++;
    totalPrice += price;

    // show in html
    document.getElementById("count").innerText = count;
    document.getElementById("totalPrice").innerText = totalPrice.toFixed(2);
    alert(`${foodName} added successfully!`);

    // show in consle
    console.clear();
    console.log("========= ORDER =========");
    console.log("Food:", foodName);
    console.log("Price: $" + price.toFixed(2));
    console.log("Orders Count:", count);
    console.log("Total Price: $" + totalPrice.toFixed(2));
    console.log("Status: Ordered Successfully");
    console.log("=========================");
}