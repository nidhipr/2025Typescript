import { IndianMedical } from "./IndianMedical";
import { UKMedical } from "./UKMedical";
import { USMedical } from "./USMedical";
import {Medical} from "./Medical";

export class MaxHospital extends Medical implements USMedical,UKMedical,IndianMedical{
    min_fee: number =100;
    billing(): void {
      console.log('Max--billing');;
    }
    publishMedicalnews(): void {
        console.log('Max---publishMedicalNews');;
    }
    covidVaccination(): void {
        console.log('Max--covidVaccination');;
    }
    emergency(): void {
       console.log('Max--emergency');
    }
    physio(): void {
        console.log('Max--physio');
    }
    cardio(): void {
        console.log('Max--cardio');
    }
    oncology(): void {
        console.log('Max--oncology');
    }
    pedia(): void {
       console.log('Max--pedia');
    }
    dental(): void {
        console.log('Max--dental');
    }
    gastro(): void {
       console.log('Max--gastro');
    }
    ent(): void {
        console.log('Max--ent');
    }
//indivisual method
     opd(): void {
    console.log('max--opd');
     } 

      override reaserch(): void{
        console.log('Max -- research');
    }

}