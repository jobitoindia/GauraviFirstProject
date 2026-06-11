let var1:number = 10;   
let var2:number = 5;

function addtion(a: number, b: number): number {
    return a + b;
}

function subtraction(a: number, b: number): number {
    return a - b;
}

function multiplication(a: number, b: number): number {
    return a * b;
}

function division(a: number, b: number): number {           
    return a / b;
}

console.log('the addition is '+addtion(var1,var2));
console.log('the subtraction is '+subtraction(var1,var2));
console.log('the multiplication is '+multiplication(var1,var2));
console.log('the division is '+division(var1,var2));