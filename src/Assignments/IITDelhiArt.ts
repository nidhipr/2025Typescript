import { IITDelhi } from "./IITDelhi";

export class IITDelhiArt extends IITDelhi{

    Arts(): void{
        console.log('IITDelhiArt---->Art&Painting');
    }

    computer(): void {
        console.log('IITDelhiArt---->computer');
    }
    history(): void {
        console.log('IITDelhiArt---->history');
    }
}