var http = require('http');
var url = require('url');
var fs = require('fs');

//Função para ler um arquivo e escreve-lo na response
function readFile(response, file){

    fs.readFile(file, function(err, data){
        //Quando ler, escreve na response o conteúdo
        response.end(data);
    })
}
//Função Callback
var callback = function(request, response){
    response.writeHead(200, {"Content-type": "application/json; charset=utf-8"})
    //Faz o parse da URL separando o caminho(endpoint)
    var parts = url.parse(request.url);
    var path = parts.path;
    
    //Verifica Rotas:
    if(parts.path == "/rota1/cadastro"){
        readFile(response, "cadastro.json");
    }else if(parts.path == "/rota1"){
       readFile(response, "catalogo.json");
    }else if(parts.path == "/rota2"){
        readFile(response, "dados.json" );
    }
}

var server = http.createServer(callback);


server.listen(3000);
console.log("Servidor iniciado em http://localhost:3000...");