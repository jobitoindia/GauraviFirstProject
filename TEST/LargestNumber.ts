let num1:number = 100;
let num2:number = 200;
let num3:number = 500;

if(num1 >= num2 && num1 >= num3) {
    console.log(`${num1} is the largest number.`);
}   
else if(num2 >= num1 && num2 >= num3) {
    console.log(`${num2} is the largest number.`);
}
else {
    console.log(`${num3} is the largest number.`);
}   