function getstudentinfo<t>(info:t):t{

    return info;
}

console.log(getstudentinfo<string>("yash"));
console.log(getstudentinfo<number>(101));

console.log(getstudentinfo<string>("A grade"));