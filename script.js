// QUESTION 1 Add two number
let a = 5;
let b = 5;
console.log(`Output  is ${a+b}`);

// QUESTION 2 Find the truthy and folse
let c = 5;
let d = 3;

if(c > d){
    console.log(`True`);
}
else{
    console.log(`False`);
}

// QUESTION 3 use the and , or opretor
let e = 30;
let f = 20;

if(e % 10 === 0 && f % 10 === 0){
    console.log(`True`);
}
else if(e % 10 === 0 || f % 10 === 0){
    console.log(`True`);
}
else{
    console.log(`False`);
}

// QUESTION 4 Ckeck the Index
let n = 4123;
let stringNumber = n.toString();

console.log(stringNumber[0]);

// QUESTION 5 Find the remender by module
let n1 = 4123;

let result = n1 % 10;
console.log(result);

// QUESTION 6
let g = 8;
let h = 9;
let result1 = h % g;
console.log(`Output : ${result1}`);

// QUESTION 7 Multiple
let i = 4;
let j = 7;
console.log(`Output ${i*j}`);

// QUESTION 8 find the add and average
let k = 60;
let l = 30;
let m = 110;
let totalMarks = 300;

let sum = k+l+m;
let avg = (sum/totalMarks)*100;
console.log(`Sum is ${sum} and Average is ${avg}`);

