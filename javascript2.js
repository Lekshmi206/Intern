

let studentName = "Lekshmi";
let age = 21;
let mark = 85;
let isPassed = true;
console.log("Student Name:", studentName);
console.log("Age:",age);
console.log("Mark:",mark);
console.log("Passed:", isPassed);


let Age = 20;
if (Age >= 18) {
    console.log("Eligible to Vote");
} else {
    console.log("Not Eligible to Vote");
}


let num = 7;
if (num % 2 == 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}


let marks = 78;
if (marks >= 90) {
    console.log("Grade A");
}
else if (marks >= 75) {
    console.log("Grade B");
}
else if (marks >= 50) {
    console.log("Grade C");
}
else {
    console.log("Fail");
}


let name = "Lekshmi"; 
let rollNo = 101; 
let active = true; 
let address; 
let phone = null; 
console.log("Name:", name);
console.log("Roll No:", rollNo);
console.log("Active:", active);
console.log("Address:", address);
console.log("Phone:", phone);
   


function add(a,b){
    return a+b;
}
let result = add(10,20);
console.log(result);

function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log(num + " is Even");
    } else {
        console.log(num + " is Odd");
    }
}
checkEvenOdd(7);

function Largest(a, b, c) {
    if (a >= b && a >= c) {
        console.log("Largest number is:", a);
    } else if (b >= a && b >= c) {
        console.log("Largest number is:", b);
    } else {
        console.log("Largest number is:", c);
    }
}
Largest(15, 25, 10);

console.log("Even numbers from 1 to 50:");
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

console.log("Reverse counting from 20 to 1:");
let n = 20;
while (n >= 1) {
    console.log(n);
    n--;
}
