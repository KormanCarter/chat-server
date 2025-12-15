const net = require('net')
const fs = require('fs');
const readline = require('readline')
let num = 1
let user = `user ${num}`
const client = net.createConnection(3000, () => {
    console.log("connection");
});

client.on("data", (data) => {
    console.log(data.toString());
    fs.appendFileSync('chat.log', `${data.toString()}\n`);
});

client.on('error', (err) => {
    console.error('Error:', err);
});

client.on('end', () => {
    console.log('Disconnected from server');
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.on('line', (line) => {
    
        client.write(line);
        fs.appendFileSync('chat.log', `${user}: ${line}\n`);
})
