const increaseMarks =function(marks){
    return marks.map(mark => mark+10)
}

const marks =[20,50,80,60,90]

const updateMarks = increaseMarks(marks);
console.log(updateMarks);
