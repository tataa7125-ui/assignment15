export class User {
  id: number;
  name: string;
  email: string;
  password: string;
  phone: string;
  age: number;

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    if (age < 10 || age > 60) {
      throw new Error("Age must be between 10 and 60");
    }
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.age = age;
  }

  displayInfo(): void {
    console.log(`User Info:
    ID: ${this.id}
    Name: ${this.name}
    Email: ${this.email}
    Phone: ${this.phone}
    Age: ${this.age}`);
  }
}