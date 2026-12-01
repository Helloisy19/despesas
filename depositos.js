
const adicionar = document.getElementById("add_tran");

adicionar.addEventListener("click", function() {
    document.querySelector('.seg_tel').style.display = "flex";
});

const formulario = document.getElementById("form_entrada");
const tipo = document.getElementById("motivo");
const valor = document.getElementById("valor");
const data = document.getElementById("data_saida");
const tabela = document.getElementById("novas_saídas");

const api_url = "https://tesoureiroback-1.onrender.com/tesouraria/despesas";

function formatarValor(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function formatarData(data) {
    if (!data) {
        return "Data não informada";
    }

    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
}

async function carregar() {
    try {
        const resposta = await fetch(api_url);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar despesas");
        }

        const despesas = await resposta.json();
        console.log("Despesas recebidas do backend:", despesas);

    despesas.forEach(function(despesa) {
        console.log("Motivo:", despesa.motivo);
        console.log("Valor:", despesa.valor);
        console.log("Data:", despesa.data_saida);
});

        tabela.innerHTML = "";

        if (despesas.length === 0) {
            const linha = document.createElement("tr");
            const coluna = document.createElement("td");

            coluna.colSpan = 3;
            coluna.textContent = "Nenhuma despesa cadastrada";

            linha.appendChild(coluna);
            tabela.appendChild(linha);

            return;
        }

        despesas.forEach(function(despesa) {
            const linha = document.createElement("tr");

            const colData = document.createElement("td");
            const colValor = document.createElement("td");
            const colTipo = document.createElement("td");

            colData.textContent = formatarData(despesa.data_saida);
            colValor.textContent = formatarValor(despesa.valor);
            colTipo.textContent = despesa.motivo;

            linha.appendChild(colData);
            linha.appendChild(colValor);
            linha.appendChild(colTipo);

            tabela.appendChild(linha);
        });

    } catch(erro) {
        console.error("Erro ao buscar despesas:", erro);
        alert("Não foi possível carregar as despesas!");
    }
}

formulario.addEventListener("submit", async function(event) {
    event.preventDefault();

    const dados = {
        motivo: tipo.value,
        valor: Number(valor.value),
        data_saida: data.value
    };

    console.log("Dados enviados:", dados);

    try {
        const resposta = await fetch(api_url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        });

        if (!resposta.ok) {
            const mensagem = await resposta.text();
            throw new Error(mensagem || "Erro ao cadastrar despesa");
        }

        /*alert("Despesa cadastrada com sucesso!");*/

        formulario.reset();

        document.querySelector(".seg_tel").style.display = "none";

        await carregar();

    } catch(erro) {
        console.error("Erro ao cadastrar:", erro);
        alert("Não foi possível cadastrar! Verifique o console.");
    }
});

carregar();

const voltar = document.getElementById("voltar");
voltar.addEventListener("click", function(){
    window.location.href = "https://helloisy19.github.io/tesoureiro/";
})
const painel_financeiro = document.getElementById("pf");
painel_financeiro.addEventListener("click", function(){
    window.location.href = "https://helloisy19.github.io/tesoureiro/";
})
const despesas = document.getElementById("d")
despesas.addEventListener("click", function(){
    window.location.href = "https://helloisy19.github.io/entradas/"
})
