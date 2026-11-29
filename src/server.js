import server from './server/index.js';

const port = process.env.PORT;
const host = process.env.HOST;

server.listen(port, () => {
    console.log(`Server running at http://${host}:${port}`)
});

console.log("Halo! Kita akan mulai membuat RESTful API");