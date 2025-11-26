import { Employee } from "./EmployeeData.ts";

class User extends Employee{

 constructor(name: string, age: number, salary: number,isActive: boolean){
        super(name,age,salary,isActive);
 }
    static start(): void{
        let u1 = new User('nidhi',30,35,true);
            console.log(u1.name);
            console.log(u1.age);
            console.log(u1.isActive);
            console.log(u1.getSalary());
            console.log(u1.getUserData());
            
            

        }
    }
User.start();