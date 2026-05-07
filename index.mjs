import net from 'net';

const server = net.createServer((socket) => {
    // Will only be called when a client connects to the server - when tcp handshake is complete

    console.log('TCP handshake successful, client connected with IP: ' + socket.remoteAddress + ' and port: ' + socket.remotePort + ' and family: ' + socket.remoteFamily + ' \n');

    socket.write('Hello from the TCP server! \n'); // Fed into a tcp segement and sent to the client

    socket.on('data', (data) => {
        console.log('Received data from client: ' + data.toString() + '\n');
    });
});


server.listen(8080, "127.0.0.1"); // Listen on port 8080 and localhost