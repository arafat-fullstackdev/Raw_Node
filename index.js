//title
//descriptions
//author

//?D
const http = require("http");

//?app obj
const app={};

//?config 
app.config = {
     port:3000,
};
//create server
app.createServer =() =>{
    const server = http.createServer(app.handleReqRes);
    server.listen(app.config.port, ()=> {
            console.log(`listening to port ${app.config.port}`);
    });
   
};

// handle req
app.handleReqRes =(rew,res) =>{
    res.send("Hello Raw!");
};

//* server call
app.createServer();