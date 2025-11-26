export interface UKMedical{
 min_fee: number;
    //only method declaration. no method body -abstract class
    //this concept is called abstraction.
    //cannot create object/instant of Interface

    oncology(): void;
    pedia(): void;
    dental(): void;
    emergency(): void;

   // 100%abstraction
}