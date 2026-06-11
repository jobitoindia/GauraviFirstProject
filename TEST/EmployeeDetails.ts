interface EmployeeDetail {
    name: string;
    age: number;
    department: string;
}    



function employeeDetails(employeeDetail: EmployeeDetail) 
{
    console.log(`Employee Name: ${employeeDetail.name}`);
    console.log(`Employee Age: ${employeeDetail.age}`);
    console.log(`Employee Department: ${employeeDetail.department}`);       
}

employeeDetails(
    { name: 'John Doe', age: 30, department: 'Engineering' }
);