
import { BMW, Car } from "../inhertitance/car";
import { User } from "./user";
let u = new User('nidhi',30,35);
u.drive();
//u.shares = 20;//not allowed
console.log(u.shares);

let bm = new BMW('l1','black',55);
bm.start();
bm.autoparking();
bm.stop();
