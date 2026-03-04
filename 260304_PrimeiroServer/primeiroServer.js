//Carrega os dMódulos Necessários:
const http = require('http');

//Criar um servidor http para envio de mensagem:
var server = http.createServer(function(request, response){
    //Define o cabeçalho (header) com otipo de resposta:
    response.writeHead(200, {"Content-type": "text/plain"});
    //Mensagem de Retorno:
    response.end("Ola Mundo Node.. Fatec 217/n");
})


//Configuração do server:
server.listen(3000);
console.log("Servidor iniciando em http://localhost:3000");