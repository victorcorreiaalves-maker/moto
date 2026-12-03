
const motos = [
    {
        nome: "Kawasaki Ninja 400",
        categoria: "Esportiva",
        preco: 32900,
        imagem: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800"
    },
    {
        nome: "Yamaha MT-07",
        categoria: "Street",
        preco: 45900,
        imagem: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800"
    },
    {
        nome: "BMW GS 1250",
        categoria: "Trail",
        preco: 89900,
        imagem: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800"
    },
    {
        nome: "Harley Davidson",
        categoria: "Custom",
        preco: 79900,
        imagem: "https://images.unsplash.com/photo-1558981852-426c6c22a060?w=800"
    },
    {
        nome: "Moto Esportiva",
        categoria: "Esportiva",
        preco: 52900,
        imagem: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800"
    },
    {
        nome: "Moto Street",
        categoria: "Street",
        preco: 27900,
        imagem: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=800"
    }
];

let carrinho = [];

function mostrarMotos(lista) {
    const container = document.getElementById("lista-motos");

    container.innerHTML = "";

    if (lista.length === 0) {
        container.innerHTML = "<p>Nenhuma moto encontrada.</p>";
        return;
    }

    lista.forEach((moto) => {
        const card = document.createElement("div");
        card.className = "moto-card";

        card.innerHTML = `
            <img src="${moto.imagem}"
                 alt="${moto.nome}"
                 loading="lazy">

            <div class="moto-info">
                <h3>${moto.nome}</h3>
                <p>Categoria: ${moto.categoria}</p>

                <div class="preco">
                    ${moto.preco.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </div>

                <button class="comprar">
                    ADICIONAR AO CARRINHO
                </button>
            </div>
        `;

        card.querySelector("button").addEventListener("click", () => {
            adicionarCarrinho(moto);
        });

        container.appendChild(card);
    });
}

function filtrarMotos() {
    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    const categoria = document
        .getElementById("categoria")
        .value;

    const resultado = motos.filter(moto => {
        const nomeCorresponde = moto.nome
            .toLowerCase()
            .includes(pesquisa);

        const categoriaCorresponde =
            categoria === "todas" ||
            moto.categoria === categoria;

        return nomeCorresponde && categoriaCorresponde;
    });

    mostrarMotos(resultado);
}

function adicionarCarrinho(moto) {
    carrinho.push(moto);

    document.getElementById("quantidade").textContent =
        carrinho.length;

    alert(moto.nome + " adicionada ao carrinho!");
}

function verCarrinho() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const total = carrinho.reduce(
        (soma, moto) => soma + moto.preco, 0
    );

    const produtos = carrinho
        .map(moto => moto.nome)
        .join("\n");

    alert(
        "SEU CARRINHO:\n\n" +
        produtos +
        "\n\nTOTAL: " +
        total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })
    );
}

mostrarMotos(motos);
