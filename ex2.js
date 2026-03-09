async function missao1() {
  try {
    const resposta = await fetch("https://dog.ceo/api/breeds/list/all");
    const dados = await resposta.json();

    const racas = dados.message;
    const listaRacas = Object.keys(racas);

    // 1️⃣ Total de raças
    console.log("Total de raças:", listaRacas.length);

    // 2️⃣ Raças com sub-raças
    console.log("Raças com sub-raças:");
    for (let raca in racas) {
      if (racas[raca].length > 0) {
        console.log(raca, ":", racas[raca]);
      }
    }

    // 3️⃣ Raça com mais fotos
    let racaMaisFotos = "";
    let maiorQtd = 0;

    for (let raca of listaRacas) {
      const res = await fetch(`https://dog.ceo/api/breed/${raca}/images`);
      const imgs = await res.json();
      const qtd = imgs.message.length;

      if (qtd > maiorQtd) {
        maiorQtd = qtd;
        racaMaisFotos = raca;
      }
    }

    console.log("Raça com mais fotos:", racaMaisFotos, "-", maiorQtd);

  } catch (erro) {
    console.log("Erro:", erro);
  }
}

missao1();