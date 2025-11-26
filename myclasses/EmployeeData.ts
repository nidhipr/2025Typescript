//Access modifiers:
//public: anywhere
//private: only within the class
//protected: within the class + in the child class

export class Employee{
    public name: string;
    public age: number;
    private salary: number;
    protected isActive: boolean;

    constructor(name: string, age: number, salary: number,isActive: boolean){
        this.name = name;
        this.age = age;
        this.salary = salary;
        this.isActive = isActive;
    }

    public drive(): void {
        console.log(this.name);
        console.log(this.salary);
    }

    public getSalary(): number{
        return this.salary;
    }

    private getDetails(): void{
        console.log('get details');
    }
    protected getUserData(): void{
    console.log('get user data');
    }
}

let emp = new Employee('nidhi',30, 35,true);
console.log(emp.name);
console.log(emp.age);
//console.log(emp.isActive);//compile time error
//console.log(emp.salary);//compile time error