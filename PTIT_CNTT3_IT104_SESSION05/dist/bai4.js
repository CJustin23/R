"use strict";
class Vehicle {
    constructor(id, name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
        this.id = id;
    }
    printInfo() {
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Year: ${this.year}`);
        console.log(`Company: ${this.company}`);
    }
}
let vehicle1 = new Vehicle(1, "Car", 2020, "Toyota");
vehicle1.printInfo();
