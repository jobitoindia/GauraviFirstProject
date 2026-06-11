function hello(){
    console.log("Hello World");
}

function add(a: number, b?: number){
    if(b)
    {
    return a + b;
}
    return a;
}

function multiply(a: number, b: number = 10): number{
    return a * b;
}

// console.log(add(5, 10))/;
console.log(add(5,10));
console.log('the multiplication is '+multiply(5));
console.log('the multiplication is '+multiply(5,20));

hello();
