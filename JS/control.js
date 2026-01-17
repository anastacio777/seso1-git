// funcao para animar o botao
function animarBotao(){

    let botao = document.querySelector("#botao");

    setInterval(function(){
        botao.style.boxShadow= "0 4px 8px 0 rgba(0,0,0,0.20), 0 6px 20px 0 rgba(0,0,0,0.20)";
        botao.style.background= "linear-gradient(to right, rgb(0, 162, 255),rgb(0, 85, 255))";

    },1000);

};

// Funcao para desanimar o botao
function desanimarBotao(){
     let botao = document.querySelector("#botao");

    setInterval(function(){
        botao.style.boxShadow= "none";
        botao.style.background= "linear-gradient(to right, rgb(0, 85, 255),rgb(0, 162, 255))";

    },2000);
};

// Chamando as funcoes
animarBotao();
desanimarBotao();

