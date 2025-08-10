class Book {
  private id: number;
  private name: string;
  private author: string;

  constructor(id: number, name: string, author: string) {
    this.id = id;
    this.name = name;
    this.author = author;
  }
  public getInfo(): string {
    return `ID: ${this.id}, Tên sách: ${this.name}, Tác giả: ${this.author}`;
  }
  public getId(): number {
    return this.id;
  }
  public updateInfo(newName: string, newAuthor: string): void {
    this.name = newName;
    this.author = newAuthor;
  }
}
class Library {
  private books: Book[] = [];

  public addBook(book: Book): void {
    this.books.push(book);
  }
  public showBooks(): void {
    console.log("📚 Danh sách sách trong thư viện:");
    for (let book of this.books) {
      console.log(book.getInfo());
    }
  }
  public updateBookById(id: number, newName: string, newAuthor: string): void {
    const book = this.books.find(b => b.getId() === id);
    if (book) {
      book.updateInfo(newName, newAuthor);
      console.log(`Đã cập nhật sách có ID: ${id}`);
    } else {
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
