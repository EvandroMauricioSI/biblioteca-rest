from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

livros = []
contador = 1

@app.route('/livros', methods=['GET'])
def listar_livros():
    return jsonify(livros)

@app.route('/livros', methods=['POST'])
def cadastrar_livro():

    global contador

    dados = request.json

    livro = {
        "id": contador,
        "titulo": dados["titulo"],
        "autor": dados["autor"],
        "emprestado": False
    }

    livros.append(livro)
    contador += 1

    return jsonify(livro), 201


@app.route('/livros/<int:id>', methods=['GET'])
def buscar_livro(id):

    for livro in livros:
        if livro["id"] == id:
            return jsonify(livro)

    return jsonify({"erro": "Livro não encontrado"}), 404


@app.route('/livros/<int:id>/emprestar', methods=['PUT'])
def emprestar_livro(id):

    for livro in livros:
        if livro["id"] == id:
            livro["emprestado"] = True
            return jsonify(livro)

    return jsonify({"erro": "Livro não encontrado"}), 404


@app.route('/livros/<int:id>/devolver', methods=['PUT'])
def devolver_livro(id):

    for livro in livros:
        if livro["id"] == id:
            livro["emprestado"] = False
            return jsonify(livro)

    return jsonify({"erro": "Livro não encontrado"}), 404


@app.route('/livros/<int:id>', methods=['DELETE'])
def excluir_livro(id):

    global livros

    livros = [l for l in livros if l["id"] != id]

    return jsonify({"mensagem": "Livro removido"})


if __name__ == '__main__':
    app.run(debug=True)