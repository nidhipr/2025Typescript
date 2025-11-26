//abstract class: abstarct + non abstract method
//partial abstraction - 0 to 100% abstraction
//interface: only abstract method- 100% abstraction

export abstract class Page {

    name: string;
    timer: number;

   constructor(name: string, timer: number) {
        this.name = name
        this.timer = timer
    }
   //abstract class should never have the private constructor
   //private constructor(){};
    abstract title(): void;
    abstract url(): void;

    loadingTime(): void {
        console.log('page---loadingtime');
    }

}

export class LoginPage extends Page {

    name: string;
    timer: number;
    constructor(name: string, timer: number) {
        super(name,timer);
        this.name = name
        this.timer = timer
    }

    override title(): void {
        console.log('LoginPage--title');
    }
    override url(): void {
        console.log('LoginPage--url');
    }
    override loadingTime(): void {
        console.log('loginpage---loadingtime');
    }

    login(username: string, password: string): void {
        console.log('login with : ' + username, password);
    }

}

//cannot create object of abstract class
let l1 = new LoginPage('amzon',40);
l1.loadingTime();
l1.login('admin', 'admin');
l1.title();
l1.url();