function checkEntry() {
let answer = prompt("Are you wearing your school ID? (yes/no)");
    answer = answer.toLowerCase();

if (answer === "yes") {
    alert("Welcome to the event!");
}

let student = prompt("Are you a student? (yes/no)");
let senior = prompt("Are you a senior citizen? (yes/no)");

    student = student.toLowerCase();
    senior = senior.toLowerCase();

    if (student === "yes" || senior === "yes") {
        alert("You get a discounted fare.");
    } else {
        alert("You will pay the regular fare.");
    }

let score = Number(prompt("Enter your quiz score (0-100):"));

        if (score < 0 || score > 100) {
            alert("Invalid score");
        } else if (score >= 90) {
            alert("Excellent! You aced the quiz!");
        } else if (score >= 75) {
            alert("Good job, keep it up");
        } else if (score >= 60) {
            alert("You passed, but there's room for improvement");
        } else {
            alert("You need to review, better luck next time");
}

let choice = prompt("Choose a data promo (A, B, or C):");
choice = choice.toUpperCase();

    switch (choice) {
        case "A":
        alert("1GB for 1 day");
        break;
    case "B":
        alert("5GB for 7 days");
        break;
    case "C":
        alert("10GB for 30 days");
        break;
    default:
        alert("Invalid choice");
}

let name = prompt("Enter your username:");

    let vowelCount = 0;
    for (let i = 0; i < name.length; i++) {
    if (
        name[i] === "a" ||
        name[i] === "e" ||
        name[i] === "i" ||
        name[i] === "o" ||
        name[i] === "u"  
     ) {
        vowelCount++;
    }
    } 
    alert("Your username has " + vowelCount + " vowels");

    let username = prompt("Enter a username:");

    let hasSpace = false;
    for (let i = 0; i < username.length; i++) {
        if (username[i] === " ") {
         hasSpace = true;
         break;
    }
    }
    
    if (hasSpace) {
        console.log("Username must not contain spaces.");
    } else if (username.length < 6) {
        console.log("Username must be at least 6 characters.");
    } else {
        console.log("Valid username.");
    }
}