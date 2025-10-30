const livrosCapitulosUnicos = ["OBA", "PHM", "2JN", "3JN", "JUD"];

let livroAtual = null;
let capituloAtual = 1;
let versaoAtual = "almeida";
let totalCapitulos = 1;

const modal = document.getElementById("modal-selecao");
const tituloModal = document.getElementById("titulo-modal");
const seletorVersao = document.getElementById("seletor-versao");
const seletorCapituloModal = document.getElementById("seletor-capitulo-modal");
const botaoConfirmar = document.getElementById("botao-confirmar");
const botaoFecharModal = document.getElementById("botao-fechar-modal");

const secaoLivros = document.getElementById("secao-livros");
const secaoLeitura = document.getElementById("secao-leitura");
const tituloLivroAtual = document.getElementById("titulo-livro-atual");
const conteudoCapitulo = document.getElementById("conteudo-capitulo");
const seletorCapitulo = document.getElementById("seletor-capitulo");
const botaoCapituloAnterior = document.getElementById(
  "botao-capitulo-anterior"
);
const botaoProximoCapitulo = document.getElementById("botao-proximo-capitulo");
const botaoVoltarLivros = document.getElementById("botao-voltar-livros");

const botoesLivro = document.querySelectorAll(".botao-livro");

botoesLivro.forEach((botao) => {
  botao.addEventListener("click", () => {
    const livro = botao.dataset.livro;
    const capitulos = Number.parseInt(botao.dataset.capitulos);
    const capituloUnico = botao.dataset.capituloUnico === "true";
    const nomeLivro = botao.textContent;

    abrirModal(livro, nomeLivro, capitulos, capituloUnico);
  });
});

function abrirModal(livro, nomeLivro, capitulos, capituloUnico) {
  livroAtual = livro;
  totalCapitulos = capitulos;

  tituloModal.textContent = nomeLivro;

  seletorCapituloModal.innerHTML = "";
  for (let i = 1; i <= capitulos; i++) {
    const opcao = document.createElement("option");
    opcao.value = i;
    opcao.textContent = `Capítulo ${i}`;
    seletorCapituloModal.appendChild(opcao);
  }

  modal.classList.add("ativo");
}

function fecharModal() {
  modal.classList.remove("ativo");
}

botaoFecharModal.addEventListener("click", fecharModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    fecharModal();
  }
});

botaoConfirmar.addEventListener("click", () => {
  versaoAtual = seletorVersao.value;
  capituloAtual = Number.parseInt(seletorCapituloModal.value);

  fecharModal();
  carregarCapitulo();
});

async function carregarCapitulo() {
  secaoLivros.style.display = "none";
  secaoLeitura.style.display = "block";

  conteudoCapitulo.innerHTML = '<div class="carregando">Carregando...</div>';

  const nomeLivroCompleto = obterNomeLivro(livroAtual);
  tituloLivroAtual.textContent = `${nomeLivroCompleto} - Capítulo ${capituloAtual}`;

  atualizarControles();

  try {
    const capituloUnico = livrosCapitulosUnicos.includes(livroAtual);
    let url;

    if (capituloUnico) {
      url = `https://bible-api.com/data/${versaoAtual}/${livroAtual}/1?single_chapter_book_matching=indifferent`;
    } else {
      url = `https://bible-api.com/data/${versaoAtual}/${livroAtual}/${capituloAtual}`;
    }

    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error("Erro ao carregar capítulo");
    }

    const dados = await resposta.json();

    exibirVersiculos(dados.verses);
  } catch (erro) {
    console.error("[v0] Erro ao carregar capítulo:", erro);
    conteudoCapitulo.innerHTML =
      '<div class="erro-carregamento">Erro ao carregar o capítulo. Por favor, tente novamente.</div>';
  }
}

function exibirVersiculos(versiculos) {
  conteudoCapitulo.innerHTML = "";

  versiculos.forEach((versiculo) => {
    const divVersiculo = document.createElement("div");
    divVersiculo.className = "versiculo";

    const numeroVersiculo = document.createElement("span");
    numeroVersiculo.className = "numero-versiculo";
    numeroVersiculo.textContent = versiculo.verse;

    const textoVersiculo = document.createElement("span");
    textoVersiculo.className = "texto-versiculo";
    textoVersiculo.textContent = versiculo.text;

    divVersiculo.appendChild(numeroVersiculo);
    divVersiculo.appendChild(textoVersiculo);

    conteudoCapitulo.appendChild(divVersiculo);
  });
}

function atualizarControles() {
  seletorCapitulo.innerHTML = "";
  for (let i = 1; i <= totalCapitulos; i++) {
    const opcao = document.createElement("option");
    opcao.value = i;
    opcao.textContent = `Capítulo ${i}`;
    if (i === capituloAtual) {
      opcao.selected = true;
    }
    seletorCapitulo.appendChild(opcao);
  }

  botaoCapituloAnterior.disabled = capituloAtual === 1;
  botaoProximoCapitulo.disabled = capituloAtual === totalCapitulos;
}

seletorCapitulo.addEventListener("change", (e) => {
  capituloAtual = Number.parseInt(e.target.value);
  carregarCapitulo();
});

botaoCapituloAnterior.addEventListener("click", () => {
  if (capituloAtual > 1) {
    capituloAtual--;
    carregarCapitulo();
  }
});

botaoProximoCapitulo.addEventListener("click", () => {
  if (capituloAtual < totalCapitulos) {
    capituloAtual++;
    carregarCapitulo();
  }
});

botaoVoltarLivros.addEventListener("click", () => {
  secaoLeitura.style.display = "none";
  secaoLivros.style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function obterNomeLivro(codigo) {
  const nomes = {
    GEN: "Gênesis",
    EXO: "Êxodo",
    LEV: "Levítico",
    NUM: "Números",
    DEU: "Deuteronômio",
    JOS: "Josué",
    JDG: "Juízes",
    RUT: "Rute",
    "1SA": "1 Samuel",
    "2SA": "2 Samuel",
    "1KI": "1 Reis",
    "2KI": "2 Reis",
    "1CH": "1 Crônicas",
    "2CH": "2 Crônicas",
    EZR: "Esdras",
    NEH: "Neemias",
    EST: "Ester",
    JOB: "Jó",
    PSA: "Salmos",
    PRO: "Provérbios",
    ECC: "Eclesiastes",
    SNG: "Cânticos",
    ISA: "Isaías",
    JER: "Jeremias",
    LAM: "Lamentações",
    EZK: "Ezequiel",
    DAN: "Daniel",
    HOS: "Oséias",
    JOL: "Joel",
    AMO: "Amós",
    OBA: "Obadias",
    JON: "Jonas",
    MIC: "Miquéias",
    NAM: "Naum",
    HAB: "Habacuque",
    ZEP: "Sofonias",
    HAG: "Ageu",
    ZEC: "Zacarias",
    MAL: "Malaquias",
    MAT: "Mateus",
    MRK: "Marcos",
    LUK: "Lucas",
    JHN: "João",
    ACT: "Atos",
    ROM: "Romanos",
    "1CO": "1 Coríntios",
    "2CO": "2 Coríntios",
    GAL: "Gálatas",
    EPH: "Efésios",
    PHP: "Filipenses",
    COL: "Colossenses",
    "1TH": "1 Tessalonicenses",
    "2TH": "2 Tessalonicenses",
    "1TI": "1 Timóteo",
    "2TI": "2 Timóteo",
    TIT: "Tito",
    PHM: "Filemom",
    HEB: "Hebreus",
    JAS: "Tiago",
    "1PE": "1 Pedro",
    "2PE": "2 Pedro",
    "1JN": "1 João",
    "2JN": "2 João",
    "3JN": "3 João",
    JUD: "Judas",
    REV: "Apocalipse",
  };
  return nomes[codigo] || codigo;
}
