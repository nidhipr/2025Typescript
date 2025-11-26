var username = 'Nidhi';
console.log(username);
var age = 30;
console.log(age);
var isActive = true;
//array: dynamic + homogeneous:only similar data type
var num = [10, 20, 30];
num.push(40);
console.log(num);
var browser = ['chrome', 'firefox', 'safari', 'opera'];
console.log(browser);
//Array with generics: <>
var names = ['tom', 'peter'];
console.log(names);
//tuple: fixed length array: heterogeneous: different type of data
var person = ['nidhi', 40];
console.log(person);
person.push('priya');
console.log(person);
var emp = ['nidhi', 'priya', 30, 30, true];
//from the ts 4.0+ : you can give name for tuple elemnets.
var employee = [101, 'Nidhi', true, 30, 35];
console.log(employee);
//enum: collections of contants:
var Browsers;
(function (Browsers) {
    Browsers["chrome"] = "google chrome";
    Browsers["firefox"] = "Mozilla firefox";
    Browsers["edge"] = "mS edge";
    Browsers["safari"] = "apple safari";
})(Browsers || (Browsers = {}));
console.log(Browsers);
var Env;
(function (Env) {
    Env["qa"] = "QA";
    Env["dev"] = "DEV";
    Env["uat"] = "UAT";
    Env["Prod"] = "PROD";
    Env[Env["pqa"] = 5] = "pqa";
})(Env || (Env = {}));
console.log(Env.pqa);
//any: any type of data
var data = 45;
data = 'playwright';
data = true;
data = 120;
data = 12.33;
console.log(data);
//unknown: no idea what is the value of it
var value = 'hellonnnnnnnnnn';
console.log(value);
if (typeof value === 'string') {
    console.log(value.length);
}
