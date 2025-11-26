let myusername: string = 'tom';
let myage: number = 20;

type userID = string | number;
let myuserID: userID = 'naveenautomation';
let custID: userID = 1234;

console.log(myuserID);
console.log(custID);

type status = 'pending' | 'inprogress' |'completed';
let orderStatus: status = 'completed';
//let orderStatus: status = 'testing';

type httpStatus =  400 | 200 |100;
type buttonSize = 'small'| 'medium'|'large';
let loginBtn: buttonSize = 'medium';

type User ={
    id: string | number,
    name: string,
    salary: number,
    isActive: boolean,
    createdAt: Date
}

let newuser: User ={
     id: 123,
    name: 'nidhi',
    salary: 40,
    isActive: true,
    createdAt: new Date()
}

console.log(newuser);

