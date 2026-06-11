let rollNo: number[] = [1, 2, 3, 4, 5];
console.log(rollNo[1]);

console.log(rollNo);

let rn: Array<number> = [6, 7, 8, 9, 10];
console.log(rn);

let names: string[] = ['Alice', 'Bob', 'Charlie'];
console.log(names); 

let couples: [number, string];
couples = [1, 'Alice'];
couples = [2, 'Bob'];
couples = [3, 'Charlie'];
console.log(couples);   

enum colosr {Red, Green, Blue};
let c: colosr = colosr.Green;
console.log(c);

console.log(colosr[0]);

let randomValue: unknown = 10;
randomValue = 'Hello';
console.log(randomValue);

let choice: number | string;
choice = 42;
choice = 'Hello';
console.log(choice);

let age: number = 25;
console.log(age);

let per: bigint = 9007199254740991n;
console.log(per);

let isActive: boolean = true;
console.log(isActive);

let personName: string = "SHREE";
console.log(personName);

console.log(`Hello ${personName}`);

console.log('the name of the person is ' + personName + ' and his age is ' + age + ' and his percentage is ' + per + ' and he is active: ' + isActive);