import { WebPage } from "./WebPage";

export class HomePage extends WebPage{
    override url(): void {
       console.log('HomePage--url');;
    }
    override menuBar(): void {
        console.log('HomePage--menuBar');;
    }

    header(): void{
        console.log('HomePage--header');
    }
    footer(): void{
        console.log('HomePage--footer');
    }
}

let hp = new HomePage();
hp.url();
hp.welcomePage();
hp.header();
hp.footer();
hp.menuBar();