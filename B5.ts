class Rectangle {
  private width: number;
  private height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  public getWidth(): number {
    return this.width;
  }

  public setWidth(value: number): void {
    if (value > 0) {
      this.width = value;
    } else {
      console.log("Chiều rộng phải lớn hơn 0.");
    }
  }

  public getHeight(): number {
    return this.height;
  }

  public setHeight(value: number): void {
    if (value > 0) {
      this.height = value;
    } else {
      console.log("Chiều cao phải lớn hơn 0.");
    }
  }

  public getArea(): number {
    return this.width * this.height;
  }

  public getPerimeter(): number {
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
