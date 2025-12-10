//------------- VAR, LET, CONST ----------------
var a = 10;
var a = 20;  
let b = 10;
b = 20; 
const c = 10;

// ---------------- DATA TYPES ----------------
var p = 20;
var q = "Hello";
var bool = true;
var r;
var s = null;

// ---------------- ARRAY ----------------
var arr1 = [1, 2, 3, 4, 5];
console.log(arr1);

// ---------------- OBJECT ----------------
var object = {
    name: "Nethra",
    age: 19
};
console.log(object);

// ---------------- ARITHMETIC OPERATORS ----------------
var a1 = 10;
var b1 = 20;

console.log(a1 + b1);
console.log(a1 - b1);
console.log(a1 * b1);
console.log(a1 / b1);
console.log(a1 % b1);

// ---------------- RELATIONAL OPERATORS ----------------
console.log(a1 > b1);
console.log(a1 < b1);
console.log(a1 <= b1);
console.log(a1 >= b1);
console.log(a1 != b1);
console.log(a1 == b1);
console.log(a1 !== b1);
console.log(a1 === b1);

// ---------------- ASSIGNMENT OPERATORS (a1) ----------------
console.log(a1);
a1 += 10;
console.log(a1);
a1 *= 2;
console.log(a1);
a1 /= 2;
console.log(a1);
a1 %= 2;
console.log(a1);

// ---------------- LOGICAL OPERATORS ----------------
console.log(a && b);
console.log(a || b);
console.log(!a);
console.log(!b);

// ---------------- FOR LOOP ----------------
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// ---------------- WHILE LOOP ----------------
a1 = 0;
while (a1 !== 5) {
    a1++;
    console.log("a1 value:", a1);
}
console.log("Final a1:", a1);

// ---------------- DO-WHILE LOOP ----------------
do {
    console.log("Running do-while once:", a1);
} while (a1 == 1);

// ---------------- IF-ELSE ----------------
if (a % 2 === 0) {
    console.log("even");
} else {
    console.log("odd");
}

// ---------------- SWITCH CASE ----------------
var day = 3;
switch (day) {
    case 1: console.log("Monday"); break;
    case 2: console.log("Tuesday"); break;
    case 3: console.log("Wednesday"); break;
    default: console.log("Invalid day");
}

// ---------------- TERNARY OPERATOR ----------------
a = 10;
var result = (a % 2 === 0) ? "even" : "odd";
console.log(result);

// ---------------- DATA TYPE CHECK ----------------
var big = 9007199254740991;
var sym = Symbol("li");

console.log(typeof a);
console.log(typeof result);
console.log(typeof q);
console.log(typeof p);
console.log(typeof bool);
console.log(typeof r);
console.log(typeof s);
console.log(typeof big);
console.log(typeof sym);

// ---------------- ARROW FUNCTION ----------------
var add = (x, y) => x + y;
console.log(add(5, 10));

// ---------------- SPREAD OPERATOR ----------------
const arrA = [1, 2, 3, 4, 5];
const arrB = [...arrA, 20, 10];
console.log(arrA);
console.log(arrB);

// ---------------- DESTRUCTURING OBJECT ----------------
const { name, age, mark } = {
    name: "Nethra",
    age: 19,
    mark: 95
};
console.log(name, age, mark);

// ---------------- for...in (index) ----------------
var arrX = [10, 20, 30, 40, 50];
for (let i in arrX) {
    console.log(i);
}

// ---------------- for...of (value) ----------------
for (let j of arrX) {
    console.log(j);
}

// ---------------- forEach LOOP ----------------
arrX.forEach((value, index) => {
    console.log(value, index);
});

// ---------------- CLASS ----------------
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    display() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}
var person1 = new Person("Nethra", 19);
person1.display();

// ---------------- PRIME NUMBER CHECK ----------------
function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}
console.log("Prime 11:", isPrime(11));
console.log("Prime 12:", isPrime(12));

// ---------------- PALINDROME CHECK ----------------
function isPalindrome(str) {
    const len = str.length;
    for (let i = 0; i < len / 2; i++) {
        if (str[i] !== str[len - 1 - i]) {
            return false;
        }
    }
    return true;
}
console.log("Palindrome 'madam':", isPalindrome("madam"));
console.log("Palindrome 'hello':", isPalindrome("hello"));

// ---------------- VAR SCOPE ----------------
var a2 = 10;
if (true) {
    var b2 = 20;
    console.log(a2);
}
console.log(a2, b2);

// ---------------- HOISTING ----------------
console.log(x);
var x = 5;

function addTwo() {
    console.log(10 + 20);
}
addTwo();

// ---------------- OBJECT for...in ----------------
var obj = {
    name: "John",
    age: 30,
    city: "New York"
};
for (let i in obj) {
    console.log(i, obj[i]);
}

// ---------------- CALLBACK EXAMPLES ----------------
var demo = () => {
    console.log("This is a callback function");
}

var main = (callback) => {
    console.log("Inside main function");
    callback();
}
main(demo);

// Callback with parameters
var addNumbers = (x, y, callback) => {
    let sum = x + y;
    callback(sum);
}
addNumbers(10, 20, (result) => {
    console.log("Sum is:", result);
});

// ---------------- setTimeout ----------------
console.log("Start");
setTimeout(() => {
    console.log("Inside setTimeout after 2 seconds");
}, 2000);
demo();

// ---------------- Template Literals ----------------
var myAge = 24;
var str = `My age is ${myAge} years`;
console.log(str);

// ---------------- Map ----------------
var arr = [1, 2, 3, 4, 5];
var double = arr.map(num => num * 2);
console.log(double);

// ---------------- Filter ----------------
var even = arr.filter(num => num % 2 === 0);
console.log(even);

// ---------------- Reduce ----------------
var total = arr.reduce((sum, num) => sum + num, 0);
console.log(total);

// ---------------- Combined Example ----------------
var evencount = arr.map(num => num ** 3)
                   .filter(num => num % 2 === 0)
                   .reduce((count) => count + 1, 0);
console.log(evencount);

// ---------------- Student Example ----------------
var student = [
    { name: "Alice", score: 85 },
    { name: "Bob", score: 92 },
    { name: "Charlie", score: 78 }
];

// filter
var studentMark = student.filter(stu => stu.score >= 80);
console.log(studentMark);

// map
var studentNames = student.map(stu => stu.name);
console.log(studentNames);

// reduce
var totalScore = student.reduce((total, stu) => total + stu.score, 0);
console.log(totalScore);

var averageScore = totalScore / student.length;
console.log(averageScore);

// ---------------- Promise Example ----------------
const promise = new Promise((resolve, reject) => {
    let success = true;
    if (success) {
        resolve("Promise resolved successfully");
    } else {
        reject("Promise rejected");
    }
});

promise
    .then((message) => console.log(message))
    .catch((error) => console.log(error));

// ---------------- ASYNC / AWAIT EXAMPLE ----------------
const getData = async () => {
    try {
        var res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        var data = await res.json();
        console.log(data);
    } catch (err) {
        console.log(err);
    }
};

getData();
