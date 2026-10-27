"use strict";
class student {
    name;
    studentid;
    grade;
    address;
    constructor(name, studentid, grade, address) {
        this.name = name;
        this.studentid = studentid;
        this.grade = grade;
        this.address = address;
    }
    displaydetails() {
        console.log("std name: " + this.name);
        console.log("std Id: " + this.studentid);
        console.log("std grade: " + this.grade);
        console.log("std address: " + this.address);
    }
}
const std = new student("tom", 101, "A", "mumbai");
std.displaydetails();
