import { User } from "./User";
import { Admin } from "./Admin";
import { Note, NoteWithAuthor } from "./Note";
import { Notebook, UserWithNotebooks } from "./Notebook";
import { DataStorage } from "./DataStorage";

console.log("======= DEMO =======\n");


const user1 = new User(1, "Ahmed", "ahmed@email.com", "pass123", "0501234567", 25);
user1.displayInfo();


const admin = new Admin(2, "Sara", "sara@admin.com", "adminpass", "0507654321", 30);
admin.displayInfo();
admin.manageNotes("Delete outdated notes");

const note1 = new Note(1, "Meeting Notes", "Discussed project timeline and milestones for Q2.");
const note2 = new Note(2, "Shopping List", "Milk, eggs, bread, butter, and coffee.");
console.log("\nNote preview:", note1.preview());

const notebook1 = new Notebook(1, "Work Notebook");
notebook1.addNote(note1);
notebook1.addNote(note2);
notebook1.listNotes();
notebook1.removeNote(2);
notebook1.listNotes();


const userWithNB = new UserWithNotebooks(3, "Omar", "omar@email.com", "pass456", "0509876543", 22);
userWithNB.addNotebook(notebook1);


const noteWithAuthor = new NoteWithAuthor(3, "Research", "Findings on AI trends.", user1);
noteWithAuthor.showAuthor();


const noteStorage = new DataStorage<Note>();
noteStorage.addItem(note1);
noteStorage.addItem(note2);
console.log("\nAll stored notes:", noteStorage.getAllItems().map((n) => n.title));
noteStorage.removeItem(note1);
console.log("After removal:", noteStorage.getAllItems().map((n) => n.title));