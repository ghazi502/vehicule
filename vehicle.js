"use strict";
// vehicle.ts
Object.defineProperty(exports, "__esModule", { value: true });
// Implement the Car class
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
// Create an instance of Car
const myCar = new Car("Toyota", "Corolla", 2022);
// Call the start method
myCar.start();
//# sourceMappingURL=vehicle.js.map