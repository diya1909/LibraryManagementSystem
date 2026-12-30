const express = require('express')
const app= express();
const port =8081
app.use(express.json());
app.get("/",(req,res)=>{
    res.status(200).json({
        message:"Home Page :-)"
    })
})
// Handle all undefined routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found!"
    });
});

app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)

})