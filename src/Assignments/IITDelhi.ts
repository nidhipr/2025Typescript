import { Courses } from "./Courses";
import { IndianEducation } from "./IndianEducation";
import { UKEducation } from "./UKEducation";
import { USEducation } from "./USEducation";

export class IITDelhi extends Courses implements IndianEducation,USEducation,UKEducation{
    mathematics(): void {
        console.log('IITDelhi---->Mathematics');
    }
    hindi(): void {
        console.log('IITDelhi---->hindi');
    }
    biology(): void {
     console.log('IITDelhi---->biology');
    }
    english(): void {
        console.log('IITDelhi---->english');
    }
    generalKnowledge(): void {
        console.log('IITDelhi---->generalKnowledge');
    }
    economics(): void {
        console.log('IITDelhi---->economics');;
    }
    computer(): void {
     console.log('IITDelhi---->computer');
    }
    geography(): void {
        console.log('IITDelhi---->geography');;
    }
    history(): void {
        console.log('IItDelhi---->history');;
    }
   socialScience(): void{
        console.log('IITDelhi---->SocialScience');
    }
    PCM(): void {
        console.log('IITDelhi---->PCM');
    }
    PCB(): void {
        console.log('IITDelhi---->PCB');
    }
}