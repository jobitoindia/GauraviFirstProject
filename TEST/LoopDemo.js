"use strict";
// let iterationCount:number = 10;
// for(let i = 1; i <= iterationCount; i++) {
//     console.log(i);
// }
function additionOfNumber(count) {
    let sum = 0;
    for (let i = 1; i <= count; i++) {
        sum += i;
    }
    console.log(`The sum of first ${count} numbers is ${sum}`);
}
additionOfNumber(10);
