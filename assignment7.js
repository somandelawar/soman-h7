// 1. Start Game





let userName = prompt("What's your name?");






let userAge = Number(prompt("How old are you?"));




let favPlace = prompt("Which planet do you like?");




alert("Hello " + userName + "! You are " + userAge + " years old and ready for " + favPlace + "!");


// 2. Setup

let items = ['Fuel Tank', 'Oxygen Cylinder', 'Food Pack', 'Space Suit'];






let ship = {
    
    
    
    
    
    
    
    'Fuel Tank': { qty: 3, state: 'full' },



    'Oxygen Cylinder': { qty: 5, state: 'full' },







    'Food Pack': { qty: 10, state: 'ready' },


    'Space Suit': { qty: 2, state: 'ready' }
};

let score = 0;


// 3. Missions

for (let round = 1; round <= 3; round++) {










    let decision = prompt("Mission " + round + ": Do you accept? (yes/no)");







    if (decision && decision.toLowerCase() === "yes") {

        let show = "Supplies list:\n";





        for (let i of items) {
            show += "- " + i + "\n";





        }







        let select = prompt(show + "Choose one:");





        if (ship[select] && ship[select].qty > 0) {

            ship[select].qty -= 1;






            score += 15;

            alert("You used " + select + " successfully!");  







        } else {
            alert("This item is not available!");
        }

    } else {
        alert("Mission ignored.");
    }
}


// 4. Refill Function

if (decision && decision.toLowerCase() === "yes") {
    // code
} else {
    alert("Mission ignored.");
}