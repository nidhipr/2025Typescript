//method overloading
//mutiple method:name remain same, parameter will also remain same

class Calc{
    //overloaded methods: signature prototype: no method body 
add(a: number, b:number): number;
add(a: string, b:string): string;
add(a: string,b: boolean):string;

//single implementation only :with the body 
add(a: any, b: any): any{
    return a+b;
}
}

let c1 = new Calc();
let r1 = c1.add(10,20);
console.log(r1);

let s1 = c1.add('hello','playwright');
console.log(s1);

let b1 =c1.add('hello',true);
console.log(b1);

console.log("=======================");

class Ecomm{
    search(name: string,colour: string): string[];
    search(name: string,price: number): string[];
    search(name: string,price: number,seller: string): string[];
    search(name: string,price: number,seller: string,zip: number): string[];


    search(name:string, colourOrprice: string|number, seller?: string, zip?: number): string[]{

        console.log('searching the products.....');
        console.log(`${name} - ${colourOrprice} - ${seller} -${zip}`);
        return['macbook','imac','pro']
    }
}

let e1 = new Ecomm();
let p1 = e1.search('shirt','white');
console.log(p1);

let n1 = e1.search('mobile',30);
console.log(n1);

let t1 = e1.search('bag',20,'amazon');
console.log(t1);

let z1 = e1.search('chocolate',10,'amazon',1001);
console.log(z1);

function login(username: string, password: string):boolean;
function login(username: string, password: string, role: string):boolean;
function login(username: string, otp: number):boolean;

function login(username: string, passwordOropt: string|number, role?: string): boolean{

    if(username && passwordOropt){
if(typeof passwordOropt === 'number'){
    console.log(`login with username: ${username} and otp: ${passwordOropt}`);
    return true;
}
else if (role){
    console.log(`login with username: ${username} and password: ${passwordOropt} and role: ${role}`);
return true;
}
else{
    console.log(`login with username: ${username} and password: ${passwordOropt}`);
    return true;
}
    }
    else{
        console.log('invalid creadentails');
        return false
    }
}
console.log(login('admin','admin'));
console.log(login('adnin',9090));
console.log(login('nidhi','nidhi121','admin'));