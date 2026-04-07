import { User } from "./User";

export class Note {
  id: number;
  title: string;
  content: string;
  createdAt: Date;

  constructor(id: number, title: string, content: string) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.createdAt = new Date();
  }

  preview(): string {
    const maxLength = 50;
    if (this.content.length > maxLength) {
      return this.content.substring(0, maxLength) + "...";
    }
    return this.content;
  }
}


export class NoteWithAuthor extends Note {
  author: User;

  constructor(id: number, title: string, content: string, author: User) {
    super(id, title, content);
    this.author = author;
  }

  showAuthor(): void {
    console.log(`Note "${this.title}" was created by: ${this.author.name}`);
  }
}