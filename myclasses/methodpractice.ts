export class Employee{

    getSalary(empName: String): number{
        if(empName ==='tom'){
return 12.33;
        }
            
    

else if(empName === 'peter'){
    return 14.33;
}

else{
    console.log('emp not found',+empName);
return -1;
}
}
}

//let e1 = new Employee();
//console.log(e1.getSalary("nidhi"));
