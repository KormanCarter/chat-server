const net = require('net')
const fs = require('fs');
const readline = require('readline')
let num = 1
let user = `user ${num}`
const client = net.createConnection(3000, () => {
    console.log("connection");
});

client.on("data", (data) => {
    num += 1
    user = `user ${num}`
    console.log("Welcome")
    console.log(data)
    fs.appendFileSync('chat.log', `Server: ${data}\n`);
});

client.on('error', (err) => {
    console.error('Error:', err);
});

client.on('end', () => {
    num -= 1
    user = `user ${num}`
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
