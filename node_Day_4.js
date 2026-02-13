const http= require('http');
const url=require('url');
const app=http.createServer((req,res)=>{
    res.write("<h1>Welcome to Node.js</h1>")

    const url_link ="https://www.google.com/search?sourceid=chrome&nseg=iphone+17+pro+max&q=iphone+17+pro+max"
    const result = url.parse(url_link,true)
    console.log(result)
    res.end()

})

const PORT=3000
const HOST='127.0.0.1'
app.listen(PORT,HOST,()=>{
    console.log(`Server is Running on http://${HOST}:${PORT}`)
})
