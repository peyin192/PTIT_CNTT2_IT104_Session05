"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class student {
    id;
    tuoi;
    email;
    constructor(id, tuoi, email) {
        this.id = id;
        this.tuoi = tuoi;
        this.email = email;
    }
    showInform() {
        console.log(`ID: ${this.id}`);
        console.log(`Tuổi: ${this.tuoi}`);
        console.log(`Email: ${this.email}`);
        console.log('------------------------');
    }
}
let studentList = [];
let firstStudent = new student(1, 20, "stảk@example.com");
let secondStudent = new student(2, 21, "tony@example.com");
let thirdStudent = new student(3, 22, "captain@example.com");
studentList.push(firstStudent, secondStudent, thirdStudent);
for (let st of studentList) {
    st.showInform();
}
//# sourceMappingURL=B2.js.map