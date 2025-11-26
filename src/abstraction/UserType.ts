export interface User{
    name: String;
    age: number;
    drive(): void;
}

export interface Customer{
    salary: number;
}

let user: User & Customer = {
    name: 'nidhi',
    age: 30,
    salary: 40 ,
    drive(): void {
        console.log('drive info');;
    }
}

console.log(user.name);
user.drive();
console.log(user.salary);
