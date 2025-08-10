class Vehicle {
  name: string;
  year: number;
  company: string;

  constructor(name: string, year: number, company: string) {
    this.name = name;
    this.year = year;
    this.company = company;
  }
}

const vehicle1 = new Vehicle("Toyota Camry", 2020, "Toyota");
const vehicle2 = new Vehicle("Honda Accord", 2021, "Honda");

console.log(
  `Vehicle 1: ${vehicle1.name}, ${vehicle1.year}, ${vehicle1.company}`
);
console.log(
  `Vehicle 2: ${vehicle2.name}, ${vehicle2.year}, ${vehicle2.company}`
);
