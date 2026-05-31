// const menu = [
//     {name : "Margharita", price:8},
//     {name : "Pepperoni", price:8},
//     {name : "Hawaiian", price:8},
//     {name : "Veggie", price:8},
// ]

// let orderId = 0;

// const cashInRegister = 100;
// const orderQueue = [];

// function addNewPizza(pizzaObj)
// {
//     menu.push(pizzaObj);
// }

// function placeOrder(pizzaName)
// {
//     const selectedPizza = menu.find((pizzaObj)=>{
//      return pizzaObj.name === pizzaName; 
//     });
//     cashInRegister = cashInRegister + selectedPizza.price;
//     const newOrder = {orderId: orderId,pizza : selectedPizza,status:"ordered"};
//     orderQueue.push(newOrder);
//     orderId++;
//     return newOrder;
// }

// function completeOrder(orderId)
// {
//     const order =  orderQueue.find((order)=>order.orderId === orderId);
//     order.status = "completed";
//     return order;
// }

// addNewPizza({name : "pizza 1",cost : 12});
// addNewPizza({name: "pizza type 2",cost:12});
// addNewPizza({name : "pizza type 3",cost:12});

// placeOrder("Veggie");
// completeOrder("1");
// console.log("Menu :",menu);
// console.log("cash in register : ".cashInRegister);
// console.log("Order queue : ",orderQueue);

