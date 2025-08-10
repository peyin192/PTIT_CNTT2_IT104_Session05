class Vehicle {
  name: string;
  year: number;
  brand: string;

  constructor(name: string, year: number, brand: string) {
    this.name = name;
    this.year = year;
    this.brand = brand;
  }
getInfo(): void {
    console.log(`Tên xe: ${this.name}`);
    console.log(`Năm sản xuất: ${this.year}`);
    console.log(`Hãng xe: ${this.brand}`);
  }
}
