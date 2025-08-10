"use strict";
class Student {
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
}
let students = [];
students.push(new Student(1, 20, "student1@example.com"));
students.push(new Student(2, 21, "student2@example.com"));
students.push(new Student(3, 19, "student3@example.com"));
for (let student of students) {
    console.log(`ID: ${student.id}, Age: ${student.age}, Email: ${student.email}`);
}
