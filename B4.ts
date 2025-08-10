class Vehicle {
  public name: string;              
  protected year: number;         
  private company: string;        
  public readonly id: number;      

  constructor(id: number, name: string, year: number, company: string) {
    this.id = id;
    this.name = name;
    this.year = year;
    this.company = company;
  }


  public printInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Year: ${this.year}`);
    console.log(`Company: ${this.company}`);
  }
}
let vehicle1 = new Vehicle(101, "Car", 2025, "Mercedes");
vehicle1.printInfo();
