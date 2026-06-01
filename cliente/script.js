const API = "http://127.0.0.1:5000";

async function cadastrarLivro() {

    const titulo =
        document.getElementById("titulo").value;

    const autor =
        document.getElementById("autor").value;

    await fetch(`${API}/livros`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            titulo,
            autor
        })

    });

    listarLivros();
}


async function listarLivros() {

    const resposta =
        await fetch(`${API}/livros`);

    const livros =
        await resposta.json();

    let html = "";

    livros.forEach(livro => {

        html += `
        <div class="livro">

            <strong>${livro.titulo}</strong><br>

            Autor: ${livro.autor}<br>

            Status:
            ${
                livro.emprestado
                ? "Emprestado"
                : "Disponível"
            }

            <br><br>

            <button onclick="emprestar(${livro.id})">
                Emprestar
            </button>

            <button onclick="devolver(${livro.id})">
                Devolver
            </button>

            <button onclick="excluir(${livro.id})">
                Excluir
            </button>

        </div>
        `;
    });

    document.getElementById("resultado")
        .innerHTML = html;
}


async function emprestar(id) {

    await fetch(
        `${API}/livros/${id}/emprestar`,
        {
            method: "PUT"
        }
    );

    listarLivros();
}


async function devolver(id) {

    await fetch(
        `${API}/livros/${id}/devolver`,
        {
            method: "PUT"
        }
    );

    listarLivros();
}


async function excluir(id) {

    await fetch(
        `${API}/livros/${id}`,
        {
            method: "DELETE"
        }
    );

    listarLivros();
}

listarLivros();