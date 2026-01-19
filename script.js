    const botaoPlayPause = document.getElementById('play-pause');
    const botaoProximoCapitulo = document.getElementById('proximo');
    const botaoCapituloAnterior = document.getElementById('anterior');
    const botaoTextoCapitulo = document.getElementById('capitulo');
    const audio = document.getElementById('audio-capitulo');
    const qtdeCap = 10;

    let estaTocando = false;
    let capituloAtual = 1;


    function TocarFaixa() {
        console.log('Clicou');
        audio.play();
        estaTocando = true;
        console.log('Deu play');

        botaoPlayPause.classList.add("tocando");
    }

    function PausarFaixa() {
        console.log('Clicou');
        audio.pause();
        estaTocando = false;
        console.log('Deu pause');

        botaoPlayPause.classList.remove("tocando");
    }

    function TocarouPausouFaixa() {
        if (estaTocando === true) {
            PausarFaixa(); 
        } else {
            TocarFaixa();
        }
    }

    function ProximoCapitulo() {
        PausarFaixa()

        if (capituloAtual < qtdeCap) {
            capituloAtual = capituloAtual + 1;
        
        } else{
            capituloAtual = 1;
        }

        audio.src = "./audios/" + capituloAtual + ".mp3 "
        botaoTextoCapitulo.innerText = "Capítulo " +  capituloAtual;
    }

    function CapituloAnterior() {
        PausarFaixa()

        if(capituloAtual === 1){
            capituloAtual = qtdeCap;
        } else{
            capituloAtual = capituloAtual - 1;
        }
        audio.src = "./audios/" + capituloAtual + ".mp3 "
            botaoTextoCapitulo.innerText = "Capítulo " +  capituloAtual;
    }


    botaoPlayPause.addEventListener('click', TocarouPausouFaixa);
    botaoProximoCapitulo.addEventListener('click', ProximoCapitulo);
    botaoCapituloAnterior.addEventListener('click', CapituloAnterior);
