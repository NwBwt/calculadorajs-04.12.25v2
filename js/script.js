    //pega o valor digitado no input e guarda em nome
    //declara a variável nome
    let resultado;
    let expressao = "";  //tipo string

    function pegar(caracter) {
    if (caracter != "=") {
        if (caracter == "ce"){
            expressao = 0
            document.getElementById("tela").value = ""
        }else{
            expressao = expressao + caracter
            document.getElementById("tela").value = expressao
        }
    }else {
            resultado = eval(expressao)
            document.getElementById("tela").value = resultado
        }

        
        
    }