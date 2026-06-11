class studDetails{
    studentName:string;
    studentAge:number;
    studentMobNo: number;
    studEmail: string;

    constructor(studentName:string, studentAge:number, studentMobNo:number, studEmail:string)
    {
        this.studentName = studentName;
        this.studentAge = studentAge;
        this.studentMobNo = studentMobNo;
        this.studEmail = studEmail;
    }

    displayDetails(){
        console.log(`Student Name: ${this.studentName}`);
        console.log(`Student Age: ${this.studentAge}`);
        console.log(`Student Mobile Number: ${this.studentMobNo}`);
        console.log(`Student Email: ${this.studEmail}`);
    }
}

let student1 = new studDetails('SHREE', 25, 1234567890, 'shree@example.com');
student1.displayDetails();

let student2 = new studDetails('RAJ', 22, 9876543210, 'raj@example.com');
student2.displayDetails();
