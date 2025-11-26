export class Car {

    //public name: string;
    //public colour: string;
    //public price: number;

    /*constructor(name: string, colour: string, price: number) {
       this.name = name
       this.colour = colour
      this.price = price
    }*/
    //if constructor is not created  ts will add one hidden default constructor

    start(): void {
        console.log('car start');
    }

    stop(): void{
        console.log('car stop');
    }
}

export class BMW extends Car {

   public name: string;
    public colour: string;
    public price: number;


    constructor(name: string, colour: string, price: number) {
        //call the super class constructor
        //super(name, colour, price );
        super();
        this.name = name
        this.colour = colour
        this.price = price
    }

    override start(): void {
        console.log('BMW start');
    }

    autoparking(): void{
        console.log('BMW autoparking');
    }

}

/*function start() {
    throw new Error("Function not implemented.");
}*/
