let num1 = 9 / 0;
console.log(num1);

function m1(){
    console.log('m1 method');
    m2();
}


function m2(){
    console.log('m2 method');
    try{
    m3();
}
catch(error){
    console.log(error);
}
finally{
    console.log('logout');
}
}

function m3(){
    console.log('m3 method');
     throw new Error('==Some error===');
}

m1();
console.log('BYE!!!');