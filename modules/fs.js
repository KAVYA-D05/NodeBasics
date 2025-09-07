const fs=require('fs')

// const fileName='demo.txt';
// fs.writeFile(fileName,'hello this is my write file',(err)=>{
//     if(err) throw err;
//     console.log('file writing is succesfull')
// });


fs.appendFileSync('demo1.txt','utf-8')
console.log('this is my new sync file');


fs.writeFileSync('demo1.txt','hello this is my sync file')
console.log('file write')

function readFile()
{
    fs.readFile(fileName,'utf-8',(err,data)=>
    {
        if(err)throw err;
        console.log(data)
    })
}
const  data= fs.readFileSync('demo1.txt','utf-8')
console.log(data);
readFile();

//append new content
fs.appendFile(fileName,'\nhello!!!\nThis is Kavya.\nIm from coimbatore but study in BIT.',(err)=>{
    if(err)throw err;
    console.log("append successfully");
})



//delete
// fs.unlink('demo3.text',(err)=>{
//     if(err) throw err;
//     console.log("deleted successfully");
// })


fs.unlinkSync('demo1.txt')
console.log('file deleted')