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
    getInfo() {
        return `ID: ${this.id}, Tên sách: ${this.name}, Tác giả: ${this.author}`;
    }
    getId() {
        return this.id;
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
        console.log("📚 Danh sách sách trong thư viện:");
        for (let book of this.books) {
            console.log(book.getInfo());
        }
    }
    updateBookById(id, newName, newAuthor) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(newName, newAuthor);
            console.log(`Đã cập nhật sách có ID: ${id}`);
        }
        else {
            console.log(`Không tìm thấy sách có ID: ${id}`);
        }
    }
}
let book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
let book2 = new Book(2, "Phàm Nhân Tu Tiên", "Vong Ngữ");
let book3 = new Book(3, "Harry Potter", "J.K. Rowling");
let book4 = new Book(4, "Cthulu", "H.P. Lovecraft");
let book5 = new Book(5, "Già Thiên", "Thái Động");
let myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);
console.log("🔍 Trước khi cập nhật:");
myLibrary.showBooks();
myLibrary.updateBookById(3, "Harry Potter và Hòn đá phù thủy", "J.K. Rowling");
console.log("\n🔍 Sau khi cập nhật:");
myLibrary.showBooks();
//# sourceMappingURL=B7.js.map