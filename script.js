function clicou() {
	var dataAtual = new Date();
    console.log(dataAtual);
	var dataString = dataAtual.toLocaleString();
    console.log(dataString);
	document.getElementById("hora-atual").innerText = "Hora Atual : " + dataString;
}

function color() {
	// Lista de cores agradáveis
	const cores = ["red", "green", "blue", "yellow", "purple", "orange"];
	// Seleciona uma cor aleatória diferente da atual
   let corAtual = document.body.style.background;
	let novaCor;
	do {
		novaCor = cores[Math.floor(Math.random() * cores.length)];
	} while (corAtual.includes(novaCor));
	document.body.style.background = novaCor;
}