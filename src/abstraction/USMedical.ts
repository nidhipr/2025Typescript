import { UNHC } from "./UNHC";
import { WHO } from "./WHO";

export interface USMedical extends WHO,UNHC{

    physio(): void;
    cardio(): void;
    emergency(): void;
}