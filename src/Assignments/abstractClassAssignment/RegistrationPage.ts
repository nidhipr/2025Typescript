import { WebPage } from "./WebPage";

export class RegistrationPage extends WebPage{
    override url(): void {
       console.log('RegistrationPage--url');;
    }
    override menuBar(): void {
        console.log('RegistrationPage--menuBar');;
    }
    
header(): void{
        console.log('RegistrationPage--header');
    }
    footer(): void{
        console.log('RegistrationPage--footer');
    }
}

let rp = new RegistrationPage();
rp.footer();
rp.header();
rp.menuBar();
rp.url();
rp.welcomePage();