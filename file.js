const fs = require('fs')

fs.writeFile('welcome.txt',"hello node",{encording: 'utf8', flag:"w+"},()=>{
    console.log("File created successfully")
}
);