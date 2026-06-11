class studentDetails{
    name:string;
    age:number;
    mobNo: number;

    constructor(name:string, age:number, mobNo:number){
        this.name = name;
        this.age = age;
        this.mobNo = mobNo;
    }

    displayDetails(){
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`Mobile Number: ${this.mobNo}`);
    }
}   

let student1 = new studentDetails('SHREE', 25, 1234567890);
student1.displayDetails();

let student2 = new studentDetails('RAJ', 22, 9876543210);
student2.displayDetails();

    