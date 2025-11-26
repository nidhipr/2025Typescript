let username: string = 'Nidhi';
console.log(username);

let age: number = 30;
console.log(age);

let isActive: boolean = true;
//array: dynamic + homogeneous:only similar data type
let num: number[] = [10,20,30];
num.push(40);
console.log(num);

let browser: string[] =['chrome','firefox','safari','opera'];
console.log(browser);

//Array with generics: <>
let names: Array<string> =['tom','peter'];
console.log(names);

//tuple: fixed length array: heterogeneous: different type of data
//if we push anything it will be added at the end
let person: [string,number] = ['nidhi',40];
console.log(person);
person.push('priya');
console.log(person);

let emp: [string,string,number,number,boolean] = ['nidhi','priya',30,30,true];

//from the ts 4.0+ : you can give name for tuple elemnets.
let employee: [id: number,name: String,isActive: boolean,age: number, salary: number] = 
[101,'Nidhi',true,30,35];
console.log(employee);

//enum: collections of contants:
enum Browsers{
    chrome = 'google chrome',
    firefox = 'Mozilla firefox',
    edge = 'mS edge',
    safari ='apple safari'

}
console.log(Browsers);

enum Env{
    qa = 'QA',
    dev = 'DEV',
    uat ='UAT',
    Prod ='PROD',
    pqa = 5
}
console.log(Env.pqa);

//any: any type of data
let data: any = 45;
data ='playwright';
data = true;
data = 120;
data = 12.33;
console.log(data);

//unknown: no idea what is the value of it
let value: unknown = 'hellonnnnnnnnnn';
console.log(value);
if(typeof value === 'string'){
    console.log(value.length);
}

function add(a: number,b:number){
    let s: number = a+b;
    console.log(s);

}
add(5,10);