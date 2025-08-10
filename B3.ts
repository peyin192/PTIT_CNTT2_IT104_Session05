class Employee {
  public name: string;         
  protected company: string;    
  private phone: string;      

  constructor(name: string, company: string, phone: string) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }
  public printInfo(): void {
    console.log(`Name: ${this.name}`);
    console.log(`Company: ${this.company}`);
    console.log(`Phone: ${this.phone}`);
  }
}
const employee1 = new Employee("John Doe", "TechCorp", "0936427243");
employee1.printInfo();
