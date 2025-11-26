import { WebPage } from "./WebPage";

export class LoginPage extends WebPage{
    override url(): void {
        console.log('LoginPage--URL');;
    }
    override menuBar(): void {
        console.log('LoginPage--menuBar');;
    }
    loginbutton(): void{
        console.log('LoginPage--LoginButton');
    }
    errorMessage(): void{
        console.log('LoginPage--ErrorMessage');
    }
}

let lp = new LoginPage();
lp.errorMessage();
lp.loginbutton();
lp.menuBar();
lp.url();
lp.welcomePage();