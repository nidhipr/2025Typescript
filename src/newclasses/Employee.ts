export class Employee{

    private constructor(){}

    static readPDF(): void{
        console.log('read pdf');
    }

    static writeExcel(): void{
        console.log('write in xls');
    }
}

//export class Person extends Employee{

//}
//let e = new Employee();

Employee.readPDF();
Employee.writeExcel();

