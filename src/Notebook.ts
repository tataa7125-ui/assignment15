import { Note } from "./Note";
import { User } from "./User";


export class Notebook {
  id: number;
  title: string;
  notes: Note[];

  constructor(id: number, title: string) {
    this.id = id;
    this.title = title;
    this.notes = [];
  }

  addNote(note: Note): void {
    this.notes.push(note);
    console.log(`Note "${note.title}" added to Notebook "${this.title}"`);
  }

  removeNote(noteId: number): void {
    const index = this.notes.findIndex((n) => n.id === noteId);
    if (index !== -1) {
      const removed = this.notes.splice(index, 1)[0];
      console.log(`Note "${removed.title}" removed from Notebook "${this.title}"`);
    } else {
      console.log(`Note with ID ${noteId} not found.`);
    }
  }

  listNotes(): void {
    if (this.notes.length === 0) {
      console.log(`Notebook "${this.title}" is empty.`);
    } else {
      console.log(`Notes in "${this.title}":`);
      this.notes.forEach((note) => {
        console.log(`  - [${note.id}] ${note.title}: ${note.preview()}`);
      });
    }
  }
}
export class UserWithNotebooks extends User {
  notebooks: Notebook[];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
    this.notebooks = [];
  }

  addNotebook(notebook: Notebook): void {
    this.notebooks.push(notebook);
    console.log(`Notebook "${notebook.title}" linked to user "${this.name}"`);
  }
}