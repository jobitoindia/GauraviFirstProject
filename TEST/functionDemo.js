"use strict";
function hello() {
    console.log("Hello World");
}
function add(a, b) {
    if (b) {
        return a + b;
    }
    return a;
}
function multiply(a, b = 10) {
    return a * b;
}
// console.log(add(5, 10))/;
console.log(add(5, 10));
console.log('the multiplication is ' + multiply(5));
console.log('the multiplication is ' + multiply(5, 20));
hello();
