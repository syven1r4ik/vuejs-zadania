const fs = require("fs")
const filenames = fs.readdirSync(__dirname + "/static/cwiczenia/lekcja1"); 
console.log(filenames)
