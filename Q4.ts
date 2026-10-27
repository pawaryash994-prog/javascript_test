abstract class person {

    abstract getDetail(): string;
    abstract getRole(): string
}

class Student extends person {

    constructor(public name: string,public grade : string){
        super();
    }

    getDetail(): string {
        
        return `name: ${this.name},grade :${this.grade};`
    }

    getRole(): string {
        
        return "student";
    }
}

class Teacher extends person{

    constructor(public name: string,public subject : string){
        super();
    }
    getDetail(): string {
        return `name: ${this.name}, subject: ${this.subject}`
    }

    getRole(): string {
        return "Teacher"
    }
}

const stud = new Student("tom","A")
const teac = new Teacher("rahul","javascript")

console.log(stud.getDetail());
console.log(stud.getRole())

console.log(teac.getDetail());
console.log(teac.getRole());


