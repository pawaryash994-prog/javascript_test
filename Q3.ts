class School{

    static totalstudent:number=0;

    studentlist :string[]=[]

    addstudent(name:string){

        this.studentlist.push(name)
        School.totalstudent++;

    }

    displaystudent(){

        console.log("student"+ this.studentlist);
        console.log("total student:"+School.totalstudent);  
        
    }
}

const school1 = new School();

school1.addstudent("yash")
school1.addstudent("tom")

school1.displaystudent()