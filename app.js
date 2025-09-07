// //creating server  format text ,json,html

// const http = require('http');

// //text format
// const server1 = http.createServer((req, res) => {
//   res.writeHead(200, { 'content-type': 'text/html' });
//   res.end("hello server");
// });

// server1.listen(4000, () => {
//   console.log("server1 running at http://localhost:4000");
// });



//json format
// const server2=http.createServer((res,req)=>{
//   const data={name:'kavya'}
//   res.writeHead(200,{'content-type':'application/json'});
//   res.end(JSON.stringify(data))
// })

//html format
// const server3=http.createServer((res,req)=>{
//   res.writeHead(200,{'content-type':'text/html'});
//   res.end("<h1> hello friend</h1>")
// })


// server2.listen(4001, () => {
//   console.log("server1 running at http://localhost:4001");
// });

// server3.listen(4002, () => {
//   console.log("server1 running at http://localhost:4002");
// });


//URL

const { buffer } = require('stream/consumers');
const{URL}=require('url');
const myurl=new URL("https://www.flipkart.com/computers/monitors/pr?sid=6bo%2C9no&fm=neo%2Fmerchandising&iid=M_ce1a6f68-d7d2-4ae1-875c-0d0877d9a11f_2_372UD5BXDFYS_MC.ECL5SFI77NSY&otracker1=hp_rich_navigation_PINNED_neo%2Fmerchandising_NA_NAV_EXPANDABLE_navigationCard_cc_3_L2_view-all&cid=ECL5SFI77NSY&p%5B%5D=facets.fulfilled_by%255B%255D%3DFlipkart%2BAssured&p%5B%5D=facets.brand%255B%255D%3DASUS&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJGcm9tIOKCuTE0OTk5Il0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiQVNVUyBNb25pdG9ycyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6Ik1PTkdZNU5FQkhNNFk3WUgiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19");
console.log(myurl.protocol)
console.log(myurl.host);
console.log(myurl.pathname);
console.log(myurl.searchParams.get('th'))

//buffer -works with binary
const buf1=Buffer.from("hello guys");
const data=buf1.toString();
const data1=buf1.toJSON();
console.log(buf1)
console.log(data)
console.log(data1)
console.log(buf1[0].toString());