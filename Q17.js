const student =[
    {name: "tom", marks:95},
    {name: "jerry", marks:85},
    {name: "amit", marks:55},
    {name: "priya", marks:80}
]


const totalmark = student.reduce((total , student)=> total+student.marks,0)

console.log(totalmark);
