import express from 'express';

const app = express();

const port = process.env.PORT || 5000;

app.get("/",(req,res)=>{
    res.send("Hello World");
})

app.get("/api",(req,res)=>{
    res.json({message:"Hello from the API"});
});

app.get("/api/jokes",(req,res)=>{
    const jokes = [
        {id:1,title:"Why did the chicken cross the road?", punchline:"To get to the other side!"},
        {id:2,title:"Why don't scientists trust atoms?", punchline:"Because they make up everything!"},
        {id:3,title:"Why did the scarecrow win an award?", punchline:"Because he was outstanding in his field!"},
        {id:4,title:"Why did the bicycle fall over?", punchline:"Because it was two-tired!"},
        {id:5,title:"Why did the math book look sad?", punchline:"Because it had too many problems!"}
    ];
    res.send(jokes);
});

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})