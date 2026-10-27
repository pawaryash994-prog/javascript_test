"use strict";
class person {
}
class Student extends person {
    name;
    grade;
    constructor(name, grade) {
        super();
        this.name = name;
        this.grade = grade;
    }
    getDetail() {
        return `name: ${this.name},grade :${this.grade};`;
    }
    getRole() {
        return "student";
    }
}
class Teacher extends person {
    name;
    subject;
    constructor(name, subject) {
        super();
        this.name = name;
        this.subject = subject;
    }
    getDetail() {
        return `name: ${this.name}, subject: ${this.subject}`;
    }
    getRole() {
        return "Teacher";
    }
}
const stud = new Student("tom", "A");
const teac = new Teacher("rahul", "javascript");
console.log(stud.getDetail());
console.log(stud.getRole());
console.log(teac.getDetail());
console.log(teac.getRole());
