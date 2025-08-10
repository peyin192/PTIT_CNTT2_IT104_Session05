"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    name;
    author;
    constructor(name, author) {
        this.name = name;
        this.author = author;
    }
    getInfo() {
        return `Tên sách: ${this.name}, Tác giả: ${this.author}`;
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
}
let book1 = new Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
let book2 = new Book("Đại phụng đả canh nhân", "Chưa biết");
let book3 = new Book("Harry Potter", "J.K. Rowling");
let book4 = new Book("Cthulu", "H.P. Lovecraft");
let book5 = new Book("Già Thiên", "Thái Động");
let myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);
myLibrary.showBooks();
//# sourceMappingURL=B6.js.map