const http = require('http');
const { createServer } = require('http2');

const server = http.createServer((req, res) => {
    // res.write('this is form node js server response');
    // res.end();

    const url = req.url;
    const method = req.method;

    if (url == "/about" && method == "GET") {
        res.write('this is form node js server response /about-page');
        res.end();
    }
    if (url == "/create-blog" && method == "POST") {
        res.write('this is form node js server response / create-blog');
        res.end();
    }
    else {
        res.write('this is 404 page');
        res.end();
    }


});

server.listen(3000, () => {

    console.log('server is start');

})




// http.createServer(function (req, res) {
//     res.writeHead(200, { 'Content-Type': 'text/html' });

//     const url = req.url;

//     if (url === '/about') {
//         res.write(' Welcome to about us page');
//         res.end();
//     }
//     else if (url === '/contact') {
//         res.write(' Welcome to contact us page');
//         res.end();
//     }
//     else {
//         res.write('Hello World!');
//         res.end();
//     }
// }).listen(3000, function () {
//     console.log("server start at port 3000");
// });