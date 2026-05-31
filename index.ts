type Pizza = { 
    id : number,
    name : string,
    price : number,
}

let pizzaId = 1;

type PizzaOrder = {

    orderId : number,
    pizza : Pizza,
    status : "ordered" | "completed",
}

const menu : Pizza[] = [
    {id:1,name : "Margharita", price:8},
    {id:2,name : "Pepperoni", price:8},
    {id:3 ,name : "Hawaiian", price:8},
    {id:4,name : "Veggie", price:8},
]

let orderId = 0;

let cashInRegister = 100;
const orderQueue : PizzaOrder[] = [];

function addNewPizza(pizzaObj : Omit<Pizza,"id">) : void
{
    let obj : Pizza = {
        id : pizzaId++,
        ...pizzaObj
    }
    menu.push(obj);
}

function getPizzaDetail(identifier : string | number) : Pizza
{
    // const obj = menu.find((data) => data.id === identifier || data.name===identifier)
    // return obj;

    //check the type of variable using typeof keyworf
    // this is type narrowing

    let obj = undefined;

    if(typeof identifier === "string")
    {
       obj = menu.find((data) =>  data.name===identifier)
    }
    else if(typeof identifier === "number")
    {
        obj = menu.find((data) => data.id === identifier)
    }
    else
    {
        throw new Error("type error, identifier can be number or string only or string ")
    }

    if(!obj)
    {
        throw new Error("no pizza found");
    }
    else
    {
        return obj;
    }

}

function placeOrder(pizzaName : string) : PizzaOrder
{
    const selectedPizza = menu.find((pizzaObj)=>{
     return pizzaObj.name === pizzaName; 
    });
    if(!selectedPizza)
    {
        console.error("the piza type is not present");

        throw new Error("pizza does not exits in menu");
    }
    cashInRegister = cashInRegister + selectedPizza.price;
    const newOrder: PizzaOrder = {orderId: orderId, pizza: selectedPizza, status: "ordered"};
    orderQueue.push(newOrder);
    orderId++;
    return newOrder;
}

function completeOrder(orderId : number) : PizzaOrder
{
    const order =  orderQueue.find((order)=>order.orderId === orderId);
    if(!order)
    {
        throw new Error("Please pass correct order id")
    }
    order.status = "completed";
    return order;
}

addNewPizza({name : "pizza 1",price : 12});
addNewPizza({name: "pizza type 2",price:12});
addNewPizza({name : "pizza type 3",price:12});

placeOrder("Veggie");
completeOrder(1);
console.log("Menu :",menu);
console.log("cash in register : ",cashInRegister);
console.log("Order queue : ",orderQueue);

//primitive data type
let myName : string = "Bob"
let numberOfWheels : number = 4
let isStudent : boolean = false;
//custom types

type Address = {
    street : string,
    city : string,
    country : string,
}
type Person = {
    name : string,
    age : number,
    isStudent : boolean,
    address : Address,
}

let person1  : Person = {
    name : "Bob",
    age : 42,
    isStudent : false,
    address : {
        street : "Lalalaljpat road",
        city : "durgapur",
        country : "India",
    }
}

let person2 : Person = {
    name : "Bob",
    age : 42,
   // isstudent : false
   isStudent : false,
   address : {
    street : "some street",
    city : "some country",
    country : " pune",
   }
}
//optional params
type Identity =  {
    name : String,
    occupation? : String
}
//occupation is a optional parama and can be not provided
const id : Identity = {
    name :"Sagnik"
}

let ages:number[] = [10,20,30,40,];

//literals
const str = "bob";
//here the data type infered by typescript is not string but the value itself
//this is becuase typescript will not allow any other value other than bob

//unions 
//unios enforce fixed values on a variable
type User = {
    username : string,
    role : "guest" | "member" | "admin"
}

type UpdatedUser = Partial<User>
//Update user converts all the feild to optional and now we can opt out from passing some values
let a : Omit<User,"username">
let b : Omit<User,"username" | "role"> 
//in the above line username can be omitted
//omit helps to emit any one property
//omit multiple properties using | operator

type UserRole = "guest" | "member" | "admin";
// the user role can have only the abpve 3 values


//any should not be used, only case is js to ts migration is a valid usecase

//utility types
// there are multiple utility types like Omit, Partial, that allows and makes it flexible to operate on object
//
const gameScores = [14,12,33,42,59]
const favouriteThings = ["raindrops on roses","ehiskers on kittens","bright copper kettles","warm woolen mittens"]
const voters = [{name:"Alice",age :42},{name:"Bob",age:77}]
//use of generics
function getLastItem<T>(array : T[]) : T
{
    return array[array.length-1];
}

getLastItem(gameScores)
getLastItem(favouriteThings)
getLastItem(voters)

// the lines below shows use of generics on types 
// it has a default generics type { message  :  string}
// if nothing is metioned it will assume that data holds has a type message
// if its mentioned like DATA1 AND Data2 then accordingly type will be accepted

type ApiResponse<Data = {message : string}> = {
    data : Data,
    hasError : boolean
}

type Data1 = {
    name : string,
    age : number,
    isSenior : boolean
}

type Data2 = {
    name : string,
    make : string,
    price : number
}

const response1 : ApiResponse<Data1> = {
    data: {
        name : "Sagnik",
        age : 26,
        isSenior : false,
    },
    hasError : false
};

const response2 : ApiResponse<Data2> = {
    data : {
        name : "altok10",
        make : "maruti",
        price : 280000,
    },
    hasError : false
}

const response3 : ApiResponse = {
    data : {
        message : "Oye ballle balle oye!"
    },
    hasError : false,
}

// this is how interface can be defined and used
// for interface you can use "," and use them 
// while for types you have to use & or |

interface A 
{
    name : string
}

interface B
{
    age : string
}

interface C extends A,B {
    isTypeScript : boolean
}

const data2 : C = {
    age : "20",
    name : "sagnik",
    isTypeScript : true,
} 

// below is how type can be merged using & keyword

type AA = {
    name : string
}

type bb = {
    age : string
}

type cc = AA & bb & {
    isTypescript : boolean
}

const data3 : cc = {
    age : "20",
    name : "sagnik",
    isTypescript : false,
}

interface Transport
{
    taxPercent : number
    startPosition : string,
    endPosition : string,
}

function calculateTransportTax<T extends Transport>(port : T)
{
    console.log("Tax is",port.taxPercent);
}

interface RoadTransport extends Transport
{
    fuelCost : number,
    chassisLength : number
}

interface AirTransport extends Transport
{
    airline : string
}

const transportationObj : AirTransport = {
    airline : "Cargolux",
    startPosition : "Mumbai, IN",
    endPosition : "Hanada, Japan",
    taxPercent : 20,
} 

calculateTransportTax(transportationObj);

// ternary oerations with generics
type Generic<T> = T extends string ? true : false;
//the above statement says that T can be anything, if its a string the type will be true
// else false
// if we write it inside the angle brakets it would mean its strictly string
const testData : Generic<number> = false;
// the testData can only hold false because its type is actually false in the above case
const testData2 : Generic<string> = true;
// the above line can only hold true becasue the actual type is true

// too much nesting of tarnary should be avoided because it setoriates readability

//another example
type Generic2<T> = {
    property : T extends string? string : number
}

const testData3 : Generic2<boolean> = {
    property : 22
}

type Generic3<T> = T extends Array<infer A> ? A : never;
const bb = [true, false]
//const testData4 : Generic3<typeof bb>;
// in the above example whatever will be the type of the items in the array that will be

//infer brings out the type of the data inside it 

type AAA = ReturnType<typeof fetch>

type CustomReturnType<T extends (...args:any[])=>any> = T extends  (...args:any[])=> infer R ? R : never 

type CustomAwaitType<T> = T extends Promise<infer R> ? R : never;

// the syntax written below is templating 
// it matches the pattern of colon and sets the type accordinly and sends it back

// this kind of syntax analyses what the syntax is being set and sends it back to the variable type


type KeyValueSplitter<T extends string> = T extends `${infer k}:${infer v}` ? {
    key : k,
    value : v
} : never;

const jjj : KeyValueSplitter<"string:number"> = "tata:motor";

type O = {
    name : string,
    age : number,
}

type New<T> = {
    [P in keyof T]: boolean
}

// P is extracting the key from T and changing them to boolena
// T[P] will give you the current type
// if you hover over k you will see all the fields of O is turned to boolean

const k : New<O> = {
age: true,
name :false
}