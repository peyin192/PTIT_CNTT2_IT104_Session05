"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    name;
    author;
    constructor(id, name, author) {
        this.id = id;
        this.name = name;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    getInfo() {
        return `ID: ${this.id}, Tên sách: ${this.name}, Tác giả: ${this.author}`;
    }
    updateInfo(newName, newAuthor) {
        this.name = newName;
        this.author = newAuthor;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        console.log("Danh sách sách trong thư viện:");
        for (let book of this.books) {
            console.log(book.getInfo());
        }
    }
    searchByName(keyword) {
        const results = this.books.filter(book => book.getName().toLowerCase().includes(keyword.toLowerCase()));
        if (results.length > 0) {
            console.log(`Kết quả tìm kiếm với từ khóa "${keyword}":`);
            for (let book of results) {
                console.log(book.getInfo());
            }
        }
        else {
            console.log(`Không tìm thấy sách nào với từ khóa "${keyword}".`);
        }
    }
}
let book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
let book2 = new Book(2, "Tuổi thơ dữ dội", "Phùng Quán");
let book3 = new Book(3, "Harry Potter và Hòn đá phù thủy", "J.K. Rowling");
let book4 = new Book(4, "Đắc nhân tâm", "Dale Carnegie");
let book5 = new Book(5, "Nhà giả kim", "Paulo Coelho");
let myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);
myLibrary.showBooks();
console.log("\nTìm kiếm với từ khóa 'harry':");
myLibrary.searchByName("harry");
console.log("\n Tìm kiếm với từ khóa 'tuổi thơ':");
myLibrary.searchByName("tuổi thơ");
console.log("\nTìm kiếm với từ khóa 'kỹ năng':");
myLibrary.searchByName("kỹ năng");
//# sourceMappingURL=B8.js.map