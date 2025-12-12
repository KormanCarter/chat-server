const net = require('net');
const fs = require('fs');
const readline = require('readline');

const clients = [];
let userCount = 0;

const server = net.createServer((client) => {
    userCount++;
    client.userId = userCount;
    clients.push(client);
    client.write(`Welcome user ${userCount}`);
    
    client.on('data', (data) => {
        fs.appendFileSync('chat.log', `Client: ${data}\n`);
        console.log(`user ${client.userId}: ${data}`);
        
        // Broadcast to all other clients
        clients.forEach(otherClient => {
            if (otherClient !== client) {
                otherClient.write(`Client: ${data}`);
            }
        });
    });
    
    client.on('end', () => {
        clients.splice(clients.indexOf(client), 1);
        fs.appendFileSync('chat.log', 'Client disconnected\n');
        console.log('Client disconnected');
    });
    
    client.on('error', (err) => {
        console.error('Client error:', err);
    });
});

server.on('error', (err) => {
    console.error('Server error:', err);
});

server.listen(3000, () => {
    console.log("Listening");
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false
});

console.log('Type a message and press Enter to send to all clients:');
rl.on('line', (line) => {
    clients.forEach(client => {
        client.write(line);
    });
    fs.appendFileSync('chat.log', `Server: ${line}\n`);
});
