"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width;
    }
    setWidth(value) {
        if (value > 0) {
            this.width = value;
        }
        else {
            console.log("Chiều rộng phải lớn hơn 0.");
        }
    }
    getHeight() {
        return this.height;
    }
    setHeight(value) {
        if (value > 0) {
            this.height = value;
        }
        else {
            console.log("Chiều cao phải lớn hơn 0.");
        }
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}
let length = new Rectangle(5, 10);
console.log("Chiều rộng:", length.getWidth());
console.log("Chiều cao:", length.getHeight());
console.log("Diện tích:", length.getArea());
console.log("Chu vi:", length.getPerimeter());
length.setWidth(8);
length.setHeight(12);
console.log("Chiều rộng:", length.getWidth());
console.log("Chiều cao:", length.getHeight());
console.log("Diện tích:", length.getArea());
console.log("Chu vi:", length.getPerimeter());
//# sourceMappingURL=B5.js.map