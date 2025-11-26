export abstract class WebPage{

    abstract url(): void;
    abstract menuBar(): void;

    welcomePage(): void{
        console.log('WebPage--WelcomePage');
    }
}