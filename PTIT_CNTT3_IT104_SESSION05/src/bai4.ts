class Vehicle {
  public name: string;
  protected year: number;
  private company: string;
  public readonly id: number;

  constructor(id: number, name: string, year: number, company: string) {
    this.name = name;
    this.year = year;
    this.company = company;
    this.id = id;
  }
  public printInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Year: ${this.year}`);
    console.log(`Company: ${this.company}`);
  }
}
let vehicle1 = new Vehicle(1, "Car", 2020, "Toyota");
vehicle1.printInfo();
