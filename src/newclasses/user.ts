export class User{

    public name: string;
    public age: number;
    public salary: number;
    readonly shares: number = 1000;
//readonly - u cant change the value it is immutable
//let ,var, cont - cannot be used withing the class/
    constructor(name: string, age: number, salary: number){
        this.name = name;
        this.age = age;
        this.salary = salary ;
    }

    drive(): void {
        console.log('user is driving' +this.name) ;
    }
}

//create  the object using: new keyword
/*let u1 = new User('abhi',30,35);
console.log(u1.name);
console.log(u1.age);
u1.age = 35;
console.log(u1.age);
console.log(u1.shares);*/