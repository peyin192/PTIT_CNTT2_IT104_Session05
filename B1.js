"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    year;
    brand;
    constructor(name, year, brand) {
        this.name = name;
        this.year = year;
        this.brand = brand;
    }
    getInfo() {
        console.log(`Tên xe: ${this.name}`);
        console.log(`Năm sản xuất: ${this.year}`);
        console.log(`Hãng xe: ${this.brand}`);
    }
}
//# sourceMappingURL=B1.js.map