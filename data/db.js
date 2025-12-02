import Database from "better-sqlite3";
import { get } from "https";

const db = new Database('data/database.sqlite')

db.prepare(`CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    author TEXT,
    year TEXT)`).run();

    export const getBooks = () => db.prepare("SELECT * FROM books").all();
    export const getBook = () => db.prepare("SELECT * FROM books WHERE id = ?").get(id);
    export const saveBooks = (title, author, year) => db.prepare("INSERT INTO books (title, author, year) VALUES(?,?,?)").run(title, author, year);
    export const updateBooks = (id, title, author, year) => db.prepare("INSERT INTO books SET title = ?, author = ?, year = ? WHERE id = ?").run(id, title, author, year);

const books = getBooks();
if (books.length == 0){
    saveBooks("MacskasJanos", "Freaky Bob", "2002");
    saveBooks("JanososMacska", "Kunu Mario", "2023");
    saveBooks("Kimaradas", "Petőfi Jessica", "2011");
}  


export default db;