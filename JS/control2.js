// Variaveis globais
let controlarPergunta = 0;
let controlarPergunta2 = 1;
let contralarConfirmacoa = false;
let totalRespostaCerta = 0;
let totalRespostaErrada = 40;
let nota = 0;
let nomeCandidato = prompt("Senhor candidato(a). Por favor digite o seu nome!");
let request = 1;

//Comandos que servem de condicão para atribuir nota, respostas certas e erradas
let clicou1 = false;
let clicou2 = false;
let clicou3 = false;
let clicou4 = false;
let clicou5 = false;

//Adribuindo nome ao candidato
document.querySelector("#nome").textContent = nomeCandidato;

//Funcao para definir o estado do exame
function estado(){
    let estado= document.querySelector("#estado");

    if(nota<10){
        estado.textContent = "Reprovado"
        estado.style.color = "red";
    }
    else{
        estado.textContent = "Aprovado"
        estado.style.color = "green"
    }
}

// Esta funcao faz aparecer o painel de conclusao
function exameConcluido(){
    let concluir = document.querySelector(".finish");
        concluir.style.display = "block";
        concluir.style.marginTop = "80px";
    document.querySelector("#respostasCertas").textContent = totalRespostaCerta;
    document.querySelector("#respostasErradas").textContent = totalRespostaErrada;
    document.querySelector("#nota").textContent = nota;
    estado();
}

// Esta funcao faz desaparecer o painel do exame
function conclusao(){
    let exame = document.querySelector(".section");
    exame.style.display = "none";
    let pergunta = document.querySelector(".exame");
    pergunta.style.display = "none";
}

// Esta funcao faz funcionar a primrira pergunta
function pergunta1(){
    let controlador =20;
   fechar =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta2 caso o segundo seja igual a 0
        if(controlador===1){  
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
                pergunta2();
                finalizarPergunta1();
                descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
        
}

function pergunta2(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual foi o primeiro país a reconhecer a independência de Angola?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Frânça";
    let resposta2 = document.querySelector("#resposta2").textContent = "Alemanhã";
    let resposta3 = document.querySelector("#resposta3").textContent = "Burkina Faso";
    let resposta4 = document.querySelector("#resposta4").textContent = "Brasil";
    let resposta5 = document.querySelector("#resposta5").textContent = "Moçambique";

     fechar2 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
                pergunta3();
                finalizarPergunta2();
                descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta3(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Quantas horas tem uma semana?";
    let resposta1 = document.querySelector("#resposta1").textContent = "8.128";
    let resposta2 = document.querySelector("#resposta2").textContent = "1024";
    let resposta3 = document.querySelector("#resposta3").textContent = "10.080";
    let resposta4 = document.querySelector("#resposta4").textContent = "6.235";
    let resposta5 = document.querySelector("#resposta5").textContent = "789";

     fechar3 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
                pergunta4();
                finalizarPergunta3();
                descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta4(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é a figura de linguagem em ''chorava rios de lágrimas'' ?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Metáfora";
    let resposta2 = document.querySelector("#resposta2").textContent = "Hipérbole";
    let resposta3 = document.querySelector("#resposta3").textContent = "Ironia";
    let resposta4 = document.querySelector("#resposta4").textContent = "Aliteração";
    let resposta5 = document.querySelector("#resposta5").textContent = "Comparação";

     fechar4 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){   
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
                pergunta5();
                finalizarPergunta4();
                descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta5(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "A quem pertence a famosa frase ''Penso, logo existo'' ?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Sócrates";
    let resposta2 = document.querySelector("#resposta2").textContent = "Platão";
    let resposta3 = document.querySelector("#resposta3").textContent = "Aristóteles";
    let resposta4 = document.querySelector("#resposta4").textContent = " Nietzsche";
    let resposta5 = document.querySelector("#resposta5").textContent = "Descartes";

     fechar5 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
                pergunta6();
                finalizarPergunta5();
                descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta6(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é a galáxia onde se encontra o Sistema Solar?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Andrômeda";
    let resposta2 = document.querySelector("#resposta2").textContent = "Via Láctea";
    let resposta3 = document.querySelector("#resposta3").textContent = "Sombrero";
    let resposta4 = document.querySelector("#resposta4").textContent = "Triângulo";
    let resposta5 = document.querySelector("#resposta5").textContent = "Olho Negro";

     fechar6 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
                pergunta7();
                finalizarPergunta6();
                descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta7(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Quantos ossos tem o corpo humano?";
    let resposta1 = document.querySelector("#resposta1").textContent = "300";
    let resposta2 = document.querySelector("#resposta2").textContent = "255";
    let resposta3 = document.querySelector("#resposta3").textContent = "206";
    let resposta4 = document.querySelector("#resposta4").textContent = "120";
    let resposta5 = document.querySelector("#resposta5").textContent = "315";

     fechar7 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
                pergunta8();
                finalizarPergunta7();
                descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta8(){
     request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é o ponto mais alto do planeta?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Monte Kilimanjaro";
    let resposta2 = document.querySelector("#resposta2").textContent = "Morro do Moco";
    let resposta3 = document.querySelector("#resposta3").textContent = "Monte Everest";
    let resposta4 = document.querySelector("#resposta4").textContent = "Antártida";
    let resposta5 = document.querySelector("#resposta5").textContent = "Polo norte";

     fechar8 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
               pergunta9();
               finalizarPergunta8();
               descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta9(){
     request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Se Babaera tem 4 e Abacate tem 6 então Tartaruga tem:";
    let resposta1 = document.querySelector("#resposta1").textContent = "6";
    let resposta2 = document.querySelector("#resposta2").textContent = "4";
    let resposta3 = document.querySelector("#resposta3").textContent = "9";
    let resposta4 = document.querySelector("#resposta4").textContent = "8";
    let resposta5 = document.querySelector("#resposta5").textContent = "7";

     fechar9 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
               pergunta10();
               finalizarPergunta9();
               descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta10(){
     request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Fazem parte das 7 maravilhas de Angola, excepto:";
    let resposta1 = document.querySelector("#resposta1").textContent = "Fenda da Tunda Vala";
    let resposta2 = document.querySelector("#resposta2").textContent = "Palanca Negra";
    let resposta3 = document.querySelector("#resposta3").textContent = "Morro do Moco";
    let resposta4 = document.querySelector("#resposta4").textContent = "Floresta do Maiombe";
    let resposta5 = document.querySelector("#resposta5").textContent = "Lagoa Carumbo";

     fechar10 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
               pergunta11();
               finalizarPergunta10();
               descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta11(){
     request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Em que ano os Portugueses chegaram em Angola?";
    let resposta1 = document.querySelector("#resposta1").textContent = "1555";
    let resposta2 = document.querySelector("#resposta2").textContent = "1961";
    let resposta3 = document.querySelector("#resposta3").textContent = "1484";
    let resposta4 = document.querySelector("#resposta4").textContent = "1482";
    let resposta5 = document.querySelector("#resposta5").textContent = "1975";

     fechar11 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta12();
              finalizarPergunta11();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta12(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é a soma dos ângulos internos de um triângulo?";
    let resposta1 = document.querySelector("#resposta1").textContent = "90°";
    let resposta2 = document.querySelector("#resposta2").textContent = "120°";
    let resposta3 = document.querySelector("#resposta3").textContent = "180°";
    let resposta4 = document.querySelector("#resposta4").textContent = "270°";
    let resposta5 = document.querySelector("#resposta5").textContent = "360°";

     fechar12 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta13();
              finalizarPergunta12();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta13(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é a classe gramatical de ''rapidamente''?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Substantivo";
    let resposta2 = document.querySelector("#resposta2").textContent = "Adjectivo";
    let resposta3 = document.querySelector("#resposta3").textContent = "Advérbio";
    let resposta4 = document.querySelector("#resposta4").textContent = "Verbo";
    let resposta5 = document.querySelector("#resposta5").textContent = "Pronome";

     fechar13 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta14();
              finalizarPergunta13();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta14(){
     request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Quem é considerado o ''pai da filosofia''?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Platão";
    let resposta2 = document.querySelector("#resposta2").textContent = "Sócrates";
    let resposta3 = document.querySelector("#resposta3").textContent = "Aristóteles";
    let resposta4 = document.querySelector("#resposta4").textContent = "Parmênides";
    let resposta5 = document.querySelector("#resposta5").textContent = "Descartes";

     fechar14 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta15();
              finalizarPergunta14();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta15(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é o nome do primeiro homem a pisar na Lua?";
    let resposta1 = document.querySelector("#resposta1").textContent = "ValaYuri Gagarin";
    let resposta2 = document.querySelector("#resposta2").textContent = "Buzz Aldrin";
    let resposta3 = document.querySelector("#resposta3").textContent = "Neil Armstrong";
    let resposta4 = document.querySelector("#resposta4").textContent = "Michael Collins";
    let resposta5 = document.querySelector("#resposta5").textContent = "Alan Shepard";

     fechar15 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta16();
              finalizarPergunta15();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta16(){
     request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Como se chama a junção entre dois ossos?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Ligação";
    let resposta2 = document.querySelector("#resposta2").textContent = "Articulaçao";
    let resposta3 = document.querySelector("#resposta3").textContent = "Tendão";
    let resposta4 = document.querySelector("#resposta4").textContent = "Cartilagem";
    let resposta5 = document.querySelector("#resposta5").textContent = "Femulação";

     fechar16 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta17();
              finalizarPergunta16();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta17(){
     request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é o deserto mais extenso do mundo?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Saara";
    let resposta2 = document.querySelector("#resposta2").textContent = "Antártida";
    let resposta3 = document.querySelector("#resposta3").textContent = "Gobi";
    let resposta4 = document.querySelector("#resposta4").textContent = "Kalahari";
    let resposta5 = document.querySelector("#resposta5").textContent = "Atacama";

     fechar17 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta18();
              finalizarPergunta17();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta18(){
     request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "O que entra na água mas não se molha?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Barco";
    let resposta2 = document.querySelector("#resposta2").textContent = "Esponja";
    let resposta3 = document.querySelector("#resposta3").textContent = "Pedra";
    let resposta4 = document.querySelector("#resposta4").textContent = "Sombra";
    let resposta5 = document.querySelector("#resposta5").textContent = "Papel";

     fechar18 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta19();
              finalizarPergunta18();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta19(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Em que ano foi assinado o Acordo de Alvor?";
    let resposta1 = document.querySelector("#resposta1").textContent = "22 de Agosto de 1974";
    let resposta2 = document.querySelector("#resposta2").textContent = "4 de Fevereiro de 1961";
    let resposta3 = document.querySelector("#resposta3").textContent = "22 de Abril de 2001";
    let resposta4 = document.querySelector("#resposta4").textContent = "15 de Janeiro de 1975";
    let resposta5 = document.querySelector("#resposta5").textContent = "01 de Fevereiro de 1975";

     fechar19 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta20();
              finalizarPergunta19();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta20(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Quanto ao número de sílabas a palavra ''país'' é considerada como:";
    let resposta1 = document.querySelector("#resposta1").textContent = "Monossilábica";
    let resposta2 = document.querySelector("#resposta2").textContent = "Bissilábica";
    let resposta3 = document.querySelector("#resposta3").textContent = "Trissilábica";
    let resposta4 = document.querySelector("#resposta4").textContent = "Polissilábica";
    let resposta5 = document.querySelector("#resposta5").textContent = "Nenhuma das respostas acima";

     fechar20 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta21();
              finalizarPergunta20();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta21(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Em que ano surgiu o reino do Kongo?";
    let resposta1 = document.querySelector("#resposta1").textContent = "1502";
    let resposta2 = document.querySelector("#resposta2").textContent = "1755";
    let resposta3 = document.querySelector("#resposta3").textContent = "1800";
    let resposta4 = document.querySelector("#resposta4").textContent = "1330";
    let resposta5 = document.querySelector("#resposta5").textContent = "1400";

     fechar21 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta22();
              finalizarPergunta21();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta22(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Segundo o teorema de Pitágoras, o comprimento do quadrado da hipotenusa é igual: ";
    let resposta1 = document.querySelector("#resposta1").textContent = "A multiplicação do comprimento do quadrado dos catetos";
    let resposta2 = document.querySelector("#resposta2").textContent = "A subtração do comprimento do quadrado dos catetos";
    let resposta3 = document.querySelector("#resposta3").textContent = "A soma do comprimento do quadrado dos catetos";
    let resposta4 = document.querySelector("#resposta4").textContent = "A divisão do comprimento do quadrado dos catetos";
    let resposta5 = document.querySelector("#resposta5").textContent = "Nenhuma das respostas acima";

     fechar22 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta23();
              finalizarPergunta22();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta23(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual planeta possui o maior número de luas conhecidas?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Terra";
    let resposta2 = document.querySelector("#resposta2").textContent = "Marte";
    let resposta3 = document.querySelector("#resposta3").textContent = "Júpiter";
    let resposta4 = document.querySelector("#resposta4").textContent = "Saturno";
    let resposta5 = document.querySelector("#resposta5").textContent = "Vênus";

     fechar23 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta24();
              finalizarPergunta23();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta24(){
     request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual das linhas é formada por substantivos concretos?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Isabel, rapaz, igreja, Benguela, porção, árvore";
    let resposta2 = document.querySelector("#resposta2").textContent = "Estado, justiça, saúde, inteligência, profundidade";
    let resposta3 = document.querySelector("#resposta3").textContent = "Angola, Eduardo, Huíla";
    let resposta4 = document.querySelector("#resposta4").textContent = "homem, país, cidade, rio, casa, gato";
    let resposta5 = document.querySelector("#resposta5").textContent = "exército, enxame, horda, magote, moda, multidão, vara";

     fechar24 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta25();
              finalizarPergunta24();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta25(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é a coisa mais valiosa na vida?";
    let resposta1 = document.querySelector("#resposta1").textContent = "A glória";
    let resposta2 = document.querySelector("#resposta2").textContent = "O dinheiro";
    let resposta3 = document.querySelector("#resposta3").textContent = "A fama";
    let resposta4 = document.querySelector("#resposta4").textContent = "O tempo";
    let resposta5 = document.querySelector("#resposta5").textContent = "A liberdade";

     fechar25 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta26();
              finalizarPergunta25();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta26(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é o processo pelo qual as plantas produzem alimento?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Respiração";
    let resposta2 = document.querySelector("#resposta2").textContent = "Digestão";
    let resposta3 = document.querySelector("#resposta3").textContent = "Fotossíntese";
    let resposta4 = document.querySelector("#resposta4").textContent = "Fermentação";
    let resposta5 = document.querySelector("#resposta5").textContent = "Transpiração";

     fechar26 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta27();
              finalizarPergunta26();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta27(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é a altitude do Morro do Moco?";
    let resposta1 = document.querySelector("#resposta1").textContent = "2620 metros";
    let resposta2 = document.querySelector("#resposta2").textContent = "3000 metros";
    let resposta3 = document.querySelector("#resposta3").textContent = "2622 metros";
    let resposta4 = document.querySelector("#resposta4").textContent = "1500 metros";
    let resposta5 = document.querySelector("#resposta5").textContent = "10.000 metros";

     fechar27 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta28();
              finalizarPergunta27();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta28(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Se hoje fosse Sábado, o dia seguinte de antes de ontem seria:";
    let resposta1 = document.querySelector("#resposta1").textContent = "Quinta";
    let resposta2 = document.querySelector("#resposta2").textContent = "Sábado";
    let resposta3 = document.querySelector("#resposta3").textContent = "Domingo";
    let resposta4 = document.querySelector("#resposta4").textContent = "Quarta";
    let resposta5 = document.querySelector("#resposta5").textContent = "Sexta";

     fechar28 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta29();
              finalizarPergunta28();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta29(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é o dia da mulher angolana? ";
    let resposta1 = document.querySelector("#resposta1").textContent = "8 de Março";
    let resposta2 = document.querySelector("#resposta2").textContent = "4 de Março";
    let resposta3 = document.querySelector("#resposta3").textContent = "2 de Março";
    let resposta4 = document.querySelector("#resposta4").textContent = "20 de Março";
    let resposta5 = document.querySelector("#resposta5").textContent = "30 de Março";

     fechar29 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta30();
              finalizarPergunta29();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta30(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Em que ano foi abolida a escravatura?";
    let resposta1 = document.querySelector("#resposta1").textContent = "1878";
    let resposta2 = document.querySelector("#resposta2").textContent = "1689";
    let resposta3 = document.querySelector("#resposta3").textContent = "1992";
    let resposta4 = document.querySelector("#resposta4").textContent = "1700";
    let resposta5 = document.querySelector("#resposta5").textContent = "1720";

     fechar30 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta31();
              finalizarPergunta30();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta31(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Dada a equação 2x+2=4, selecione a solução correta.";
    let resposta1 = document.querySelector("#resposta1").textContent = "x=2";
    let resposta2 = document.querySelector("#resposta2").textContent = "x=1";
    let resposta3 = document.querySelector("#resposta3").textContent = "x=-2";
    let resposta4 = document.querySelector("#resposta4").textContent = "x=4";
    let resposta5 = document.querySelector("#resposta5").textContent = "x=0";

     fechar31 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta32();
              finalizarPergunta31();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta32(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual das opções é formada por palavras compostas por justaposição?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Aguardente, passatempo, girassol, malmequer";
    let resposta2 = document.querySelector("#resposta2").textContent = "Romanceiro, costelação, cancioneiro, reprodução";
    let resposta3 = document.querySelector("#resposta3").textContent = "Couve-flor, amor-perfeito, guarda-sol, contra-ataque";
    let resposta4 = document.querySelector("#resposta4").textContent = "Pisa-papél, água-de-colónia, navio-escola, passatempo";
    let resposta5 = document.querySelector("#resposta5").textContent = "Beija-flor, malmequer, ramalhete, Girabola";

     fechar32 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta33();
              finalizarPergunta32();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}


function pergunta33(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual filósofo disse ''Só sei que nada sei''?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Locke";
    let resposta2 = document.querySelector("#resposta2").textContent = "Platão";
    let resposta3 = document.querySelector("#resposta3").textContent = "Aristótes";
    let resposta4 = document.querySelector("#resposta4").textContent = "Descartes";
    let resposta5 = document.querySelector("#resposta5").textContent = "Sócrates";

     fechar33 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta34();
              finalizarPergunta33();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}


function pergunta34(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é o planeta que está mais próximo do Sol?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Terra";
    let resposta2 = document.querySelector("#resposta2").textContent = "Vênus";
    let resposta3 = document.querySelector("#resposta3").textContent = "Saturno";
    let resposta4 = document.querySelector("#resposta4").textContent = "Mercúrio";
    let resposta5 = document.querySelector("#resposta5").textContent = "Marte";

     fechar34 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta35();
              finalizarPergunta34();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta35(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é o maior orgão do corpo humano?";
    let resposta1 = document.querySelector("#resposta1").textContent = "A pele";
    let resposta2 = document.querySelector("#resposta2").textContent = "O coração";
    let resposta3 = document.querySelector("#resposta3").textContent = "O fígado";
    let resposta4 = document.querySelector("#resposta4").textContent = "O cérebro";
    let resposta5 = document.querySelector("#resposta5").textContent = "Os pulmões";

     fechar35 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta36();
              finalizarPergunta35();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta36(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Em qual província de Angola está localizada a praia morena?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Luanda";
    let resposta2 = document.querySelector("#resposta2").textContent = "Benguela";
    let resposta3 = document.querySelector("#resposta3").textContent = "Namibe";
    let resposta4 = document.querySelector("#resposta4").textContent = "Cuanza Sul";
    let resposta5 = document.querySelector("#resposta5").textContent = "Huambo";

     fechar36 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta37();
              finalizarPergunta36();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta37(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual produto caracteriza a produção agrícola Angolana?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Milho";
    let resposta2 = document.querySelector("#resposta2").textContent = "Soja";
    let resposta3 = document.querySelector("#resposta3").textContent = "Algodão";
    let resposta4 = document.querySelector("#resposta4").textContent = "Banana";
    let resposta5 = document.querySelector("#resposta5").textContent = "Café";

     fechar37 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta38();
              finalizarPergunta37();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta38(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é o orgão que mais consome energia no corpo humano?";
    let resposta1 = document.querySelector("#resposta1").textContent = "O coração";
    let resposta2 = document.querySelector("#resposta2").textContent = "Os pulmões";
    let resposta3 = document.querySelector("#resposta3").textContent = "O cérebro";
    let resposta4 = document.querySelector("#resposta4").textContent = "O Pâncreas";
    let resposta5 = document.querySelector("#resposta5").textContent = "Os olhos";

     fechar38 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta39();
              finalizarPergunta38();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta39(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Em que ano foi fundada a SADC?";
    let resposta1 = document.querySelector("#resposta1").textContent = "1992";
    let resposta2 = document.querySelector("#resposta2").textContent = "1985";
    let resposta3 = document.querySelector("#resposta3").textContent = "1999";
    let resposta4 = document.querySelector("#resposta4").textContent = "2000";
    let resposta5 = document.querySelector("#resposta5").textContent = "1990";

     fechar39 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta40();
              finalizarPergunta39();
              descelecionar();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

function pergunta40(){
    request++;
    document.querySelector("#controlador-pergunta").textContent = request;
    let cor = document.querySelector("#segundo");
    cor.style.color = "black";
    let s = document.querySelector("#s");
     s.style.color = "black";
    document.querySelector("#segundo").textContent = 20;
    let controlador = 20;
    controlarPergunta++;
    controlarPergunta2++;

    // os comandos abaixo servem para atribuir nova pergunta e novas opcoes de respostas
    document.querySelector("#pergunta1").textContent = "Qual é o maior oceano do mundo?";
    let resposta1 = document.querySelector("#resposta1").textContent = "Atlântico";
    let resposta2 = document.querySelector("#resposta2").textContent = "Índico";
    let resposta3 = document.querySelector("#resposta3").textContent = "Oceania";
    let resposta4 = document.querySelector("#resposta4").textContent = "Ártico";
    let resposta5 = document.querySelector("#resposta5").textContent = "Pacífico";

     fechar30 =  setInterval(function(){

        if(controlador<11){
           let cor = document.querySelector("#segundo");
           cor.style.color = "red";
           
           let s = document.querySelector("#s");
           s.style.color = "red";
        }
        
        // Chamando a pergunta3 caso o segundo seja igual a 0
        if(controlador===1){
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              conclusao();
              exameConcluido();
            },1000);
        }
            let segundo = document.querySelector("#segundo").textContent;
            let tempo = parseInt(segundo) - 1;
            document.querySelector("#segundo").textContent = tempo;
            controlador--;
    }, 1000);
}

// finaliza a pergunta1
function finalizarPergunta1(){
    clearInterval(fechar)
}
// finaliza a pergunta2
function finalizarPergunta2(){
    clearInterval(fechar2)
}
// finaliza a pergunta3
function finalizarPergunta3(){
    clearInterval(fechar3)
}
// finaliza a pergunta4
function finalizarPergunta4(){
    clearInterval(fechar4)
}
// finaliza a pergunta5
function finalizarPergunta5(){
    clearInterval(fechar5)
}
// finaliza a pergunta6
function finalizarPergunta6(){
    clearInterval(fechar6)
}
// finaliza a pergunta7
function finalizarPergunta7(){
    clearInterval(fechar7)
}
// finaliza a pergunta8
function finalizarPergunta8(){
    clearInterval(fechar8)
}
// finaliza a pergunta9
function finalizarPergunta9(){
    clearInterval(fechar9)
}
// finaliza a pergunta10
function finalizarPergunta10(){
    clearInterval(fechar10)
}
// finaliza a pergunta11
function finalizarPergunta11(){
    clearInterval(fechar11)
}
// finaliza a pergunta12
function finalizarPergunta12(){
    clearInterval(fechar12)
}
// finaliza a pergunta13
function finalizarPergunta13(){
    clearInterval(fechar13)
}
// finaliza a pergunta14
function finalizarPergunta14(){
    clearInterval(fechar14)
}
// finaliza a pergunta15
function finalizarPergunta15(){
    clearInterval(fechar15)
}
// finaliza a pergunta16
function finalizarPergunta16(){
    clearInterval(fechar16)
}
// finaliza a pergunta17
function finalizarPergunta17(){
    clearInterval(fechar17)
}
// finaliza a pergunta18
function finalizarPergunta18(){
    clearInterval(fechar18)
}
// finaliza a pergunta19
function finalizarPergunta19(){
    clearInterval(fechar19)
}
// finaliza a pergunta20
function finalizarPergunta20(){
    clearInterval(fechar20)
}
// finaliza a pergunta20
function finalizarPergunta20(){
    clearInterval(fechar20)
}
// finaliza a pergunta21
function finalizarPergunta21(){
    clearInterval(fechar21)
}
// finaliza a pergunta22
function finalizarPergunta22(){
    clearInterval(fechar22)
}
// finaliza a pergunta23
function finalizarPergunta23(){
    clearInterval(fechar23)
}
// finaliza a pergunta24
function finalizarPergunta24(){
    clearInterval(fechar24)
}
// finaliza a pergunta25
function finalizarPergunta25(){
    clearInterval(fechar25)
}
// finaliza a pergunta26
function finalizarPergunta26(){
    clearInterval(fechar26)
}
// finaliza a pergunta27
function finalizarPergunta27(){
    clearInterval(fechar27)
}
// finaliza a pergunta28
function finalizarPergunta28(){
    clearInterval(fechar28)
}
// finaliza a pergunta29
function finalizarPergunta29(){
    clearInterval(fechar29)
}
// finaliza a pergunta30
function finalizarPergunta30(){
    clearInterval(fechar30)
}
// finaliza a pergunta31
function finalizarPergunta31(){
    clearInterval(fechar31)
}
// finaliza a pergunta32
function finalizarPergunta32(){
    clearInterval(fechar32)
}
// finaliza a pergunta33
function finalizarPergunta33(){
    clearInterval(fechar33)
}
// finaliza a pergunta34
function finalizarPergunta34(){
    clearInterval(fechar34)
}
// finaliza a pergunta35
function finalizarPergunta35(){
    clearInterval(fechar35)
}
// finaliza a pergunta36
function finalizarPergunta36(){
    clearInterval(fechar36)
}
// finaliza a pergunta37
function finalizarPergunta37(){
    clearInterval(fechar37)
}
// finaliza a pergunta38
function finalizarPergunta38(){
    clearInterval(fechar38)
}
// finaliza a pergunta39
function finalizarPergunta39(){
    clearInterval(fechar39)
}
// finaliza a pergunta40
function finalizarPergunta40(){
    clearInterval(fechar40)
}

// faz a pergunta1 funcionar
pergunta1();

// As funcoes abaixo permitem selecionar uma pegunta e descelecionar as outras
function linha1(){
    let linha1 = document.querySelector("#linha1");
    linha1.style.boxShadow = "none";
    linha1.style.background = "rgb(16, 87, 201)";
    linha1.style.color = "white";

        let linha2 = document.querySelector("#linha2");
        linha2.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha2.style.background = "white";
        linha2.style.color = "black"; 

        let linha3 = document.querySelector("#linha3");
        linha3.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha3.style.background = "white";
        linha3.style.color = "black"; 

        let linha4 = document.querySelector("#linha4");
        linha4.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha4.style.background = "white";
        linha4.style.color = "black";

        let linha5 = document.querySelector("#linha5");
        linha5.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha5.style.background = "white";
        linha5.style.color = "black"; 
        contralarConfirmacoa = true;
        clicou1 = true;
}
function linha2(){
    let linha2 = document.querySelector("#linha2");
    linha2.style.boxShadow = "none";
    linha2.style.background = "rgb(16, 87, 201)";
    linha2.style.color = "white";

    let linha1 = document.querySelector("#linha1");
        linha1.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha1.style.background = "white";
        linha1.style.color = "black"; 

        let linha3 = document.querySelector("#linha3");
        linha3.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha3.style.background = "white";
        linha3.style.color = "black"; 

        let linha4 = document.querySelector("#linha4");
        linha4.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha4.style.background = "white";
        linha4.style.color = "black";

        let linha5 = document.querySelector("#linha5");
        linha5.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha5.style.background = "white";
        linha5.style.color = "black"; 
        contralarConfirmacoa = true;
        clicou2 = true;
}
function linha3(){
    let linha3 = document.querySelector("#linha3");
    linha3.style.boxShadow = "none";
    linha3.style.background = "rgb(16, 87, 201)";
    linha3.style.color = "white";

    let linha1 = document.querySelector("#linha1");
        linha1.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha1.style.background = "white";
        linha1.style.color = "black"; 

        let linha2 = document.querySelector("#linha2");
        linha2.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha2.style.background = "white";
        linha2.style.color = "black"; 

        let linha4 = document.querySelector("#linha4");
        linha4.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha4.style.background = "white";
        linha4.style.color = "black";

        let linha5 = document.querySelector("#linha5");
        linha5.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha5.style.background = "white";
        linha5.style.color = "black"; 
        contralarConfirmacoa = true;
        clicou3 =true;
}
function linha4(){
    let linha4 = document.querySelector("#linha4");
    linha4.style.boxShadow = "none";
    linha4.style.background = "rgb(16, 87, 201)";
    linha4.style.color = "white";

    let linha1 = document.querySelector("#linha1");
        linha1.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha1.style.background = "white";
        linha1.style.color = "black"; 

        let linha2 = document.querySelector("#linha2");
        linha2.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha2.style.background = "white";
        linha2.style.color = "black"; 

        let linha3 = document.querySelector("#linha3");
        linha3.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha3.style.background = "white";
        linha3.style.color = "black"; 

        let linha5 = document.querySelector("#linha5");
        linha5.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha5.style.background = "white";
        linha5.style.color = "black"; 
        contralarConfirmacoa = true;
        clicou4 = true;
}
function linha5(){
    let linha5 = document.querySelector("#linha5");
    linha5.style.boxShadow = "none";
    linha5.style.background = "rgb(16, 87, 201)";
    linha5.style.color = "white";

    let linha1 = document.querySelector("#linha1");
        linha1.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha1.style.background = "white";
        linha1.style.color = "black"; 

        let linha2 = document.querySelector("#linha2");
        linha2.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha2.style.background = "white";
        linha2.style.color = "black"; 

        let linha3 = document.querySelector("#linha3");
        linha3.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha3.style.background = "white";
        linha3.style.color = "black"; 

        let linha4 = document.querySelector("#linha4");
        linha4.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha4.style.background = "white";
        linha4.style.color = "black";
        contralarConfirmacoa = true;
        clicou5 = true;
}

//os comamdos abaixo servem para chamar as funcoes de selecao por intermedio do clique
document.querySelector("#linha1").addEventListener("click",function(){
            linha1();
});
document.querySelector("#linha2").addEventListener("click",function(){
            linha2();
});
document.querySelector("#linha3").addEventListener("click",function(){
            linha3();
});
document.querySelector("#linha4").addEventListener("click",function(){
            linha4();
});
document.querySelector("#linha5").addEventListener("click",function(){
            linha5();
});

// a funcao abaixo desceleciona todas as perguntas 
function descelecionar(){
        let linha1 = document.querySelector("#linha1");
        linha1.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha1.style.background = "white";
        linha1.style.color = "black"; 

        let linha2 = document.querySelector("#linha2");
        linha2.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha2.style.background = "white";
        linha2.style.color = "black"; 

        let linha3 = document.querySelector("#linha3");
        linha3.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha3.style.background = "white";
        linha3.style.color = "black"; 

        let linha4 = document.querySelector("#linha4");
        linha4.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha4.style.background = "white";
        linha4.style.color = "black";

        let linha5 = document.querySelector("#linha5");
        linha5.style.boxShadow = "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)";
        linha5.style.background = "white";
        linha5.style.color = "black"; 
};

// funcao para confirmar a pergunta selecionada e chamar a proxima pergunta
function proximo(){
    // pegando o valor de pergunta
    let pergunta = document.querySelector("#controlador-pergunta").textContent;
    // convertedno ele para um interiro;
    let conversor = parseInt(pergunta);
    
    switch(conversor){
        case 1:
            if(contralarConfirmacoa==true){
                 // atribuindo a cor verde para a resposta correta
                 let respostaCerta1 = document.querySelector("#linha3");
                     respostaCerta1.style.background = "green"
                     respostaCerta1.style.color = "white";
            // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                    pergunta2();
                    descelecionar();
                    finalizarPergunta1();
                },1000);
            }

            if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;
           
        case 2:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta2 = document.querySelector("#linha4");
                    respostaCerta2.style.background = "green"
                    respostaCerta2.style.color = "white";

                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                    pergunta3();
                    finalizarPergunta2();
                    descelecionar();
                },1000);
            }

            if(clicou4 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou4 = false;
            }

            contralarConfirmacoa = false;
            break;
        
        case 3:
             if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta3 = document.querySelector("#linha3");
                    respostaCerta3.style.background = "green"
                    respostaCerta3.style.color = "white";

                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                    pergunta4();
                    finalizarPergunta3();
                    descelecionar();
                },1000);
            }

            if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 4:
             if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta4 = document.querySelector("#linha1");
                    respostaCerta4.style.background = "green"
                    respostaCerta4.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                    pergunta5();
                    finalizarPergunta4();
                    descelecionar();
                },1000);
            }
             
            if(clicou1 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou1 = false;
            }
            
            contralarConfirmacoa = false;
            break;

        case 5:
             if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta5 = document.querySelector("#linha5");
                    respostaCerta5.style.background = "green"
                    respostaCerta5.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                    pergunta6();
                    finalizarPergunta5();
                    descelecionar();
                },1000);
            }

            if(clicou5 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou5 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 6:
             if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta6 = document.querySelector("#linha2");
                    respostaCerta6.style.background = "green"
                    respostaCerta6.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                    pergunta7();
                    finalizarPergunta6();
                    descelecionar();
                },1000);
            }

            if(clicou2 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou2 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 7:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta7 = document.querySelector("#linha3");
                    respostaCerta7.style.background = "green"
                    respostaCerta7.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                    pergunta8();
                    finalizarPergunta7();
                    descelecionar();
                },1000);
            }

            if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 8:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta8 = document.querySelector("#linha3");
                    respostaCerta8.style.background = "green"
                    respostaCerta8.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta9();
                finalizarPergunta8();
                descelecionar();
                },1000);
            }

            if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 9:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta9 = document.querySelector("#linha5");
                    respostaCerta9.style.background = "green"
                    respostaCerta9.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta10();
                finalizarPergunta9();
                descelecionar();
                },1000);
            }

            if(clicou5 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou5 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 10:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta10 = document.querySelector("#linha2");
                    respostaCerta10.style.background = "green"
                    respostaCerta10.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta11();
                finalizarPergunta10();
                descelecionar();
                },1000);
            }

            if(clicou2 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou2 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 11:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta11 = document.querySelector("#linha4");
                    respostaCerta11.style.background = "green"
                    respostaCerta11.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta12();
                finalizarPergunta11();
                descelecionar();
                },1000);
            }

            if(clicou4 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou4 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 12:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta12 = document.querySelector("#linha3");
                    respostaCerta12.style.background = "green"
                    respostaCerta12.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta13();
                finalizarPergunta12();
                descelecionar();
                },1000);
            }

            if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 13:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta13 = document.querySelector("#linha3");
                    respostaCerta13.style.background = "green"
                    respostaCerta13.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta14();
                finalizarPergunta13();
                descelecionar();
                },1000);
            }

            if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 14:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta14 = document.querySelector("#linha2");
                    respostaCerta14.style.background = "green"
                    respostaCerta14.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta15();
                finalizarPergunta14();
                descelecionar();
                },1000);
            }

            if(clicou2 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou2 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 15:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta15 = document.querySelector("#linha3");
                    respostaCerta15.style.background = "green"
                    respostaCerta15.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta16();
                finalizarPergunta15();
                descelecionar();
                },1000);
            }

            if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 16:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta16 = document.querySelector("#linha2");
                    respostaCerta16.style.background = "green"
                    respostaCerta16.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta17();
                finalizarPergunta16();
                descelecionar();
                },1000);
            }

            if(clicou2 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou2 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 17:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta17 = document.querySelector("#linha2");
                    respostaCerta17.style.background = "green"
                    respostaCerta17.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta18();
                finalizarPergunta17();
                descelecionar();
                },1000);
            }

            if(clicou2 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou2 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 18:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta18 = document.querySelector("#linha4");
                    respostaCerta18.style.background = "green"
                    respostaCerta18.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta19();
                finalizarPergunta18();
                descelecionar();
                },1000);
            }

            if(clicou4 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou4 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 19:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta19 = document.querySelector("#linha4");
                    respostaCerta19.style.background = "green"
                    respostaCerta19.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta20();
                finalizarPergunta19();
                descelecionar();
                },1000);
            }

            if(clicou4 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou4 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 20:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta20 = document.querySelector("#linha1");
                    respostaCerta20.style.background = "green"
                    respostaCerta20.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta21();
                finalizarPergunta20();
                descelecionar();
                },1000);
            }

             if(clicou1 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou1 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 21:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta21 = document.querySelector("#linha5");
                    respostaCerta21.style.background = "green"
                    respostaCerta21.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta22();
                finalizarPergunta21();
                descelecionar();
                },1000);
            }

             if(clicou5 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou5 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 22:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta22 = document.querySelector("#linha3");
                    respostaCerta22.style.background = "green"
                    respostaCerta22.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta23();
                finalizarPergunta22();
                descelecionar();
                },1000);
            }

             if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 23:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta23 = document.querySelector("#linha4");
                    respostaCerta23.style.background = "green"
                    respostaCerta23.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta24();
                finalizarPergunta23();
                descelecionar();
                },1000);
            }

             if(clicou4 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou4 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 24:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta24 = document.querySelector("#linha1");
                    respostaCerta24.style.background = "green"
                    respostaCerta24.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta25();
                finalizarPergunta24();
                descelecionar();
                },1000);
            }

             if(clicou1 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou1 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 25:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta25 = document.querySelector("#linha4");
                    respostaCerta25.style.background = "green"
                    respostaCerta25.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta26();
                finalizarPergunta25();
                descelecionar();
                },1000);
            }

             if(clicou4 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou4 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 26:
                if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta26 = document.querySelector("#linha3");
                    respostaCerta26.style.background = "green"
                    respostaCerta26.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta27();
                finalizarPergunta26();
                descelecionar();
                },1000);
            }

             if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 27:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta27 = document.querySelector("#linha1");
                    respostaCerta27.style.background = "green"
                    respostaCerta27.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta28();
                finalizarPergunta27();
                descelecionar();
                },1000);
            }

             if(clicou1 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou1 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 28:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta28 = document.querySelector("#linha5");
                    respostaCerta28.style.background = "green"
                    respostaCerta28.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta29();
                finalizarPergunta28();
                descelecionar();
                },1000);
            }

             if(clicou5 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou5 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 29:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta29 = document.querySelector("#linha3");
                    respostaCerta29.style.background = "green"
                    respostaCerta29.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta30();
                finalizarPergunta29();
                descelecionar();
                },1000);
            }

             if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 30:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta30 = document.querySelector("#linha1");
                    respostaCerta30.style.background = "green"
                    respostaCerta30.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta31();
                finalizarPergunta30();
                descelecionar();
                },1000);
            }

             if(clicou1 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou1 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 31:
            if(contralarConfirmacoa==true){
              // atribuindo a cor verde para a resposta correta
            let respostaCerta31 = document.querySelector("#linha2");
            respostaCerta31.style.background = "green"
            respostaCerta31.style.color = "white";
            
            // Chamando a proxima pergunta e finalizando a pergunta actual
            setTimeout(function(){
              pergunta32();
              finalizarPergunta31();
              descelecionar();
            },1000);

        }

         if(clicou2 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou2 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 32:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta32 = document.querySelector("#linha3");
                    respostaCerta32.style.background = "green"
                    respostaCerta32.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta33();
                finalizarPergunta32();
                descelecionar();
                },1000);
            }

             if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 33:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta33 = document.querySelector("#linha5");
                    respostaCerta33.style.background = "green"
                    respostaCerta33.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta34();
                finalizarPergunta33();
                descelecionar();
                },1000);
            }

             if(clicou5 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou5 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 34:
                if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta34 = document.querySelector("#linha4");
                    respostaCerta34.style.background = "green"
                    respostaCerta34.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta35();
                finalizarPergunta34();
                descelecionar();
                },1000);
            }

             if(clicou4 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou4 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 35:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta35 = document.querySelector("#linha1");
                    respostaCerta35.style.background = "green"
                    respostaCerta35.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta36();
                finalizarPergunta35();
                descelecionar();
                },1000);
            }

             if(clicou1 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou1 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 36:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta36 = document.querySelector("#linha2");
                    respostaCerta36.style.background = "green"
                    respostaCerta36.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta37();
                finalizarPergunta36();
                descelecionar();
                },1000);
            }

             if(clicou2 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou2 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 37:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta37 = document.querySelector("#linha5");
                    respostaCerta37.style.background = "green"
                    respostaCerta37.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta38();
                finalizarPergunta37();
                descelecionar();
                },1000);
            }

             if(clicou5 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou5 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 38:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta38 = document.querySelector("#linha3");
                    respostaCerta38.style.background = "green"
                    respostaCerta38.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta39();
                finalizarPergunta38();
                descelecionar();
                },1000);
            }

             if(clicou3 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou3 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 39:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta39 = document.querySelector("#linha1");
                respostaCerta39.style.background = "green"
                respostaCerta39.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                pergunta40();
                finalizarPergunta39();
                descelecionar();
                },1000);
            }

             if(clicou1 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou1 = false;
            }

            contralarConfirmacoa = false;
            break;

        case 40:
            if(contralarConfirmacoa==true){
                // atribuindo a cor verde para a resposta correta
                let respostaCerta40 = document.querySelector("#linha5");
                    respostaCerta40.style.background = "green"
                    respostaCerta40.style.color = "white";
                
                // Chamando a proxima pergunta e finalizando a pergunta actual
                setTimeout(function(){
                conclusao();
                exameConcluido();
                },1000);
            }

             if(clicou5 === true){
                totalRespostaCerta++;
                totalRespostaErrada--;
                nota += 0.5;
                clicou5 = false;
            }

            break;
    }
}

// confirmar e chamar a proxima pergunta
let confirmar = document.querySelector("#confirmar");
confirmar.addEventListener("click", ()=>{
    proximo();

});

// funcao para pular a pergunta e chamar a proxima pergunta
function pular1(){
    // pegando o valor de pergunta
    let pergunta = document.querySelector("#controlador-pergunta").textContent;
    // convertedno ele para um interiro;
    let conversor = parseInt(pergunta);
    
    switch(conversor){
        case 1:
            pergunta2();
            finalizarPergunta1();
            descelecionar();
            alert("Pulaste a pergunta 1");
            break;
    
        case 2:
            pergunta3();
            finalizarPergunta2();
            descelecionar();
            alert("Pulaste a pergunta 2");
            break;
        
        case 3:
            pergunta4();
            finalizarPergunta3();
            descelecionar();
            alert("Pulaste a pergunta 3");
            break;

        case 4:
            pergunta5();
            finalizarPergunta4();
            descelecionar();
            alert("Pulaste a pergunta 4");
            break;

        case 5:
            pergunta6();
            finalizarPergunta5();
            descelecionar();
            alert("Pulaste a pergunta 5");
            break;

        case 6:
            pergunta7();
            finalizarPergunta6();
            descelecionar();
            alert("Pulaste a pergunta 6");
            break;

        case 7:
            pergunta8();
            finalizarPergunta7();
            descelecionar();
            alert("Pulaste a pergunta 7");
            break;

        case 8:
            pergunta9();
            finalizarPergunta8();
            descelecionar();
            alert("Pulaste a pergunta 8");
            break;

        case 9:
            pergunta10();
            finalizarPergunta9();
            descelecionar();
            alert("Pulaste a pergunta 9");
            break;

        case 10:
            pergunta11();
            finalizarPergunta10();
            descelecionar();
            alert("Pulaste a pergunta 10 ");
            break;

         case 11:
            pergunta12();
            finalizarPergunta11();
            descelecionar();
            alert("Pulaste a pergunta 11 ");
            break;

        case 12:
            pergunta13();
            finalizarPergunta12();
            descelecionar();
            alert("Pulaste a pergunta 12 ");
            break;

        case 13:
            pergunta14();
            finalizarPergunta13();
            descelecionar();
            alert("Pulaste a pergunta 13 ");
            break;

        case 14:
            pergunta15();
            finalizarPergunta14();
            descelecionar();
            alert("Pulaste a pergunta 14 ");
            break;

        case 15:
            pergunta16();
            finalizarPergunta15();
            descelecionar();
            alert("Pulaste a pergunta 15 ");
            break;

        case 16:
            pergunta17();
            finalizarPergunta16();
            descelecionar();
            alert("Pulaste a pergunta 16 ");
            break;

        case 17:
            pergunta18();
            finalizarPergunta17();
            descelecionar();
            alert("Pulaste a pergunta 17 ");
            break;

        case 18:
            pergunta19();
            finalizarPergunta18();
            descelecionar();
            alert("Pulaste a pergunta 18 ");
            break;

        case 19:
            pergunta20();
            finalizarPergunta19();
            descelecionar();
            alert("Pulaste a pergunta 19 ");
            break;

        case 20:
            pergunta21();
            finalizarPergunta20();
            descelecionar();
            alert("Pulaste a pergunta 20 ");
            break;

        case 21:
            pergunta22();
            finalizarPergunta21();
            descelecionar();
            alert("Pulaste a pergunta 21 ");
            break;

        case 22:
            pergunta23();
            finalizarPergunta22();
            descelecionar();
            alert("Pulaste a pergunta 22 ");
            break;

        case 23:
            pergunta24();
            finalizarPergunta23();
            descelecionar();
            alert("Pulaste a pergunta 23 ");
            break;

        case 24:
            pergunta24();
            finalizarPergunta23();
            descelecionar();
            alert("Pulaste a pergunta 23 ");
            break;

        case 24:
            pergunta25();
            finalizarPergunta24();
            descelecionar();
            alert("Pulaste a pergunta 24 ");
            break;

        case 25:
            pergunta26();
            finalizarPergunta25();
            descelecionar();
            alert("Pulaste a pergunta 25 ");
            break;

        case 26:
            pergunta27();
            finalizarPergunta26();
            descelecionar();
            alert("Pulaste a pergunta 26 ");
            break;

        case 27:
            pergunta28();
            finalizarPergunta27();
            descelecionar();
            alert("Pulaste a pergunta 27 ");
            break;

        case 28:
            pergunta29();
            finalizarPergunta28();
            descelecionar();
            alert("Pulaste a pergunta 28 ");
            break;

        case 29:
            pergunta30();
            finalizarPergunta29();
            descelecionar();
            alert("Pulaste a pergunta 29 ");
            break;

        case 30:
            pergunta31();
            finalizarPergunta30();
            descelecionar();
            alert("Pulaste a pergunta 30 ");
            break;

        case 31:
            pergunta32();
            finalizarPergunta31();
            descelecionar();
            alert("Pulaste a pergunta 31 ");
            break;

        case 32:
            pergunta33();
            finalizarPergunta32();
            descelecionar();
            alert("Pulaste a pergunta 32 ");
            break;

        case 33:
            pergunta34();
            finalizarPergunta33();
            descelecionar();
            alert("Pulaste a pergunta 33 ");
            break;

        case 34:
            pergunta35();
            finalizarPergunta34();
            descelecionar();
            alert("Pulaste a pergunta 34 ");
            break;

        case 35:
            pergunta36();
            finalizarPergunta35();
            descelecionar();
            alert("Pulaste a pergunta 35 ");
            break;

        case 36:
            pergunta37();
            finalizarPergunta36();
            descelecionar();
            alert("Pulaste a pergunta 36 ");
            break;

        case 37:
            pergunta38();
            finalizarPergunta37();
            descelecionar();
            alert("Pulaste a pergunta 37 ");
            break;

        case 38:
            pergunta39();
            finalizarPergunta38();
            descelecionar();
            alert("Pulaste a pergunta 38 ");
            break;

        case 39:
            pergunta40();
            finalizarPergunta39();
            descelecionar();
            alert("Pulaste a pergunta 39 ");
            break;

        case 40:
            conclusao();
            exameConcluido();
            break;
    }
}

// confirmar e chamar a proxima pergunta
let pular = document.querySelector("#pular");
pular.addEventListener("click", ()=>{
    pular1();
});

 

