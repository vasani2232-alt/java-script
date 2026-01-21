//Arithmetic Operators
// let a = 5;
// let b = 2;

// console.log("a = ",a, "& b =", b);
// console.log("a + b =", a + b);
// console.log("a - b =", a - b);
// console.log("a * b =", a * b);
// console.log("a / b =", a / b);
// console.log("a % b =", a % b);
// console.log("a ** b =", a ** b);//5^2=25

//unary operator
// let a = 5;
// let b = 2;

// console.log("a = ",a, "& b =", b);
// // //a--;post 
// // --a;pre
// console.log("++a = ", ++a);//5
// console.log("a = ", a);//6

//Assignment operators
// let a = 5;
// let b = 2;

// a **=4; //a = a - 4
// console.log("a = ",a);//625

//comparison Operator
// let a = 5;
// let b = 5;

// console.log("5 >= 3", a >= b); 

//logical operator
// let a = 6;
// let b = 5;

// // console.log("cond1 && cond2 = ", a < b && a === 6);
// // console.log("cond1 || cond2 = ", a < b || a === 6);
// console.log("!(6<5) = ", !(a === b));//false

//conditional statements
 

// let name = prompt("hello!");
// console.log(name);
// let age = 25;

// age >= 18 ? "adult" : "not adult";//simpler, compact if-else


// let mode = "dark"; 
// let color;

// if(mode === "dark"){
//     color = "black";
// }else if(mode === "blue"){
//         color = "blue";
// }else if(mode === "pink"){
//         color = "pink";
// }else{
//     color = "white";
// }
// console.log(color);

// if(mode === "dark"){
//     console.log(mode);
// }
// if(age>=18){
//     console.log("you can vote");
// }
// if(age < 18){
//     console.log("you cannot vote");
// }
//practice que 1:
// let num = prompt("Enter a number:");

// if(num % 5 === 0){
//     console.log(num, "num is a multiple of 5");
// }else{
//     console.log(num, "is Not a multiple of 5");
// }
//practice que 2:

let score = prompt("Enter your score(0-100):");
let grade;

if(score >=90 && score <= 100){
    grade = "A";
}else if(score >= 70 && score <= 89){
    grade = "B";
}else if(score >= 60 && score <=69){
    grade = "C";
}else if(score >= 50 && score <=59){
    grade = "D";
}else if(score >=0 && score <=49){
    grade = "F";
}

console.log("According to your scores , your grade was :",grade);
