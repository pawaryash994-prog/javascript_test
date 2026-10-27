const student =[
    {name: "tom", marks:95},
    {name: "jerry", marks:85},
    {name: "amit", marks:55}
]

const passedstudent = student.filter(student => student.marks >80)

console.log(passedstudent);
