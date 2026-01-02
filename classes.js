
// function createUser(name, email, isActive){
//     return {
//         name,
//         email,
//         isActive
//     }
// }

// const user1 = createUser("Syed", "syed@gmail.com", true);

// const user2 = createUser("John", "john@gmail.com", true);

// const user3 = createUser("Rahul", "rahul@gmail.com", true);

// console.log(user1, user2, user3);

// this -> window
// function Car(name, model, color){
//     this.name = name;
//     this.model = model;
//     this.color = color;
// }

// const car1 = new Car("Tata", 2019, "Red");
// const car2 = new Car("Maruti", 2000, "Black");


// const obj = new Object();
// const arr = new Array();

// const currentDate = new Date();
// Number, String, Boolean

// console.log(obj, arr, currentDate);
class Car {
    constructor(name, model, color){
this.name = name;
this.model = model;
this.color = color;
    }

    getCarModel(){
        return this.model
    }
}

const car1 = new Car("Tata", 2012, "white");

console.log(car1.getCarModel());

const car2 = new Car("Nano", 2013, "red");
const car3 = new Car("Maruti", 2015, "blue");

// Car.prototype.getCarName = function(){
// console.log(this.name);
// }

car1.__proto__.getCarName = function(){
console.log(this.name);
}

car1.getCarName()
car2.getCarName()


console.log(car1, car2, car3);

// console.log(this, "this");

// const user = {
//     name: "Syed",
//     email: "syed@gmail.com",
//     isActive: true,
//     getName: function(){
//         return this;
//     }
// }

// console.log(user.getName(), "User Name");


