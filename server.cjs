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
        const message = data.toString().trim();
        
       
        if (message.startsWith('dm ')) {
            const parts = message.split(' ');
            const targetUserId = parseInt(parts[1]);
            const dmMessage = parts.slice(2).join(' ');
            

            const targetClient = clients.find(c => c.userId === targetUserId);
            
            if (targetClient) {
                targetClient.write(`DM from user ${client.userId}: ${dmMessage}\n`);
                fs.appendFileSync('chat.log', `user ${client.userId} -> user ${targetUserId}: ${dmMessage}\n`);
                console.log(`user ${client.userId} DM to user ${targetUserId}: ${dmMessage}`);
            } else {
                client.write(`User ${targetUserId} not found\n`);
            }
        } else {
            fs.appendFileSync('chat.log', `user ${client.userId}: ${message}\n`);
            console.log(`user ${client.userId}: ${message}`);
            
            clients.forEach(otherClient => {
                if (otherClient !== client) {
                    otherClient.write(`user ${client.userId}: ${message}\n`);
                }
            });
        }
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
