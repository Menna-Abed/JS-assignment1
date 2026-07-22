// Part 1
// Q1
let num1= Number("123");
console.log(num1 + 7);
// -----------------------

// Q2
let x =  0 ;
if (Boolean(x)=== false){
    console.log("Invalid");
} else{
    console.log("valid");
}

// -----------------------

// Q3
for (let i = 1; i <=10 ; i++) {
    if ( i % 2 ===0){
        continue;
    }else{
        console.log(i);
    }

}
// -----------------------

// Q4

function checkEven(num) {
    return num % 2===0;
}

const nums =  [1, 2, 3, 4, 5];

const result = nums.filter(checkEven);

console.log(result);

// -----------------------

// Q5
let arr1=[1,2,3];
let arr2=[4,5,6];
let res  = [...arr1,...arr2];
console.log(res );

// -----------------------

// Q6
let dayNum = 2;

switch (dayNum ) {

    case 1:
        console.log("Sunday");
        break;

    case 2:
        console.log("Monday");
        break;

    case 3:
        console.log("Tuesday");
        break;

    case 4:
        console.log("Wednesday");
        break;

    case 5:
        console.log("Thursday");
        break;

    case 6:
        console.log("Friday");
        break;

    case 7:
        console.log("Saturday");
        break;

    default:
        console.log("Invalid day");
}
// -----------------------

// Q7

const words =   ["a", "ab", "abc"];
const wordLength = words.map (word => word.length);

console.log( wordLength);

// -----------------------

// Q8
function checkNumber(num) {

    if (num % 3 === 0 && num % 5 === 0) {
        return "Divisible by both";
    }

    return "Not divisible by both";
}

console.log(checkNumber(15));

// -----------------------

// Q9

const square = (aNum) => aNum * aNum;

console.log(square(5));

// -----------------------

// Q10
function getInfo({ name, age } = {}) {

    return `${name} is ${age} years old`;
}

const person = {
    name: "John",
    age: 25
};

console.log(getInfo(person));

// -----------------------

// Q11
function addNums(...numbers) {
    let sum = 0;

    for (let n of numbers) {
        sum += n;
    }

    return sum;
}

console.log(addNums(1, 2, 3, 4,5));

// -----------------------

// Q12

function getMessage() {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Success") }, 3000);
    });
}

getMessage().then(message => console.log(message));

// -----------------------

// Q13

function myArrayMax(arr) {
    return Math.max(...arr);
}

const points = [1, 3, 7, 2, 4];

console.log(myArrayMax(points));

// -----------------------

// Q14
function getKeys(obje) {

    return Object.keys(obje);
}

const someone = {
    name: "John",
    age: 30
};
console.log(getKeys(someone));

// -----------------------

// Q15
let text = "The quick brown fox";
const myTxtArr = text.split(" ");
console.log(myTxtArr);

// -----------------------

//Part 2
//Q1
/*
forEach() is an array method.
It iterates over array elements, executing a specified function once for each element in the array and 
this function can't contain "break" or "continue" statements.
forEach() always returns undefined.

for...of is a language statement used to construct a loop.
It iterates over iterable objects like arrays, strings, maps .
Because it is a type of loop, it supports "break" and "continue" statements in the body.
for...of gives access to the values of iterable objects.

When to use each?
Use forEach() when we want to execute the same operation on every element.
Use for...of when you need more control, such as using break or continue.
 */

//Q2
/*
Hoisting is JS's default behavior of moving all declarations to the top of their scope during the compilation before the code is executed.
Only declarations are hoisted, not initializations.
ex.Variable Hoisting with var:
num = 7;
console.log(num);
var num;
-------
output : 7
Because JavaScript treats it like:
 |-> var num ;
 |   num = 7;
 |   console.log(num);
 |--

ex:
console.log(num);
var num = 7; //output : undefined
Because JS treats it like:
var num;
console.log(num);
num = 7;

ex.Variable Hoisting with let and const:
points = 10;
console.log(points);
let points;
-------
output : ReferenceError
Although let and const are also hoisted, but they remain in a Temporal Dead Zone from the start of the block until their declaration is encountered
(TDZ) means a period in JS between entering a scope and the initialization of variables declared with let or const
during which accessing them results in an error.
 */


//Q3
/*
 == is known as Loose Equality
It compares values only and it performs automatic type conversion when comparing operands of different types.
Ex:
console.log(7 == "7"); // Output: true because string "7" is converted to number
console.log(10 == 20 );// Output: false because different values

----------------------------

=== is known as Strict Equality
It compares both value and type.
Ex:
console.log(7 === "7"); // Output: false because one value is a number and the other is a string.
*/


//Q4
/*
try-catch is used to handle errors without stopping the program.
The try block contains the code that may cause an error, and the catch block handles the error if it occurs.
if no error occurs, the catch block is skipped.

Ex:
try {
    console.log(xyz);
} catch (error) {
    console.log("An error occurred");
}

For asynchronous operations:
In async functions, try-catch is usually used with async/await to catch errors.
It is important in asynchronous operations because API requests, database operations, or file loading may fail.
Using try-catch prevents the application from crashing, allows the program to handle errors properly, continue running and it makes debugging easier.
*/

//Q5
/*
Type conversion happens when we change a data type manually.
Ex:
let num = Number("123");
console.log(num); // Output: 123 as a number not string
------------------

Type coercion is the automatic conversion of values from one data type to another by JavaScript .
Ex :

let x = "7" + 150;
console.log(x); //Output: "7150" because JS automatically converts the number to a string.
 */

