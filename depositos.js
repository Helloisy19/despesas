const adicionar = document.getElementById("add_tran");
adicionar.addEventListener("click", function() {
    document.querySelector('.seg_tel').style.display = "flex";
});

const formulario = document.getElementById("form_entrada");
const motivo = document.getElementById("tipo");
const valor = document.getElementById("valor");
const data_saida = document.getElementById("data");
const tabela = document.getElementById("novas_saídas");
const api_url = "https://onrender.com";

function formatarValor(valor) {
    return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarData(data) {
    if (!data) return "";
    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
}

async function carregar() {
    try {
        const resposta = await fetch(api_url);
        if (!resposta.ok) {
            throw new Error("Erro ao buscar despesas");
        }
        const entradas = await resposta.json();
        tabela.innerHTML = "";

        if (entradas.length === 0) {
            const linha = document.createElement("tr");
            const coluna = document.createElement("td");
            coluna.colSpan = 3;
            coluna.textContent = "Nenhuma despesa cadastrada";
            linha.appendChild(coluna);
            tabela.appendChild(linha);
            return;
        }

        entradas.forEach(function(entrada) {
            const linha = document.createElement("tr");
            const colData = document.createElement("td");
            const colValor = document.createElement("td");
            const colMotivo = document.createElement("td");

            colData.textContent = formatarData(entrada.data_saida);
            colValor.textContent = formatarValor(entrada.valor);
            colMotivo.textContent = entrada.motivo;

            linha.appendChild(colData);
            linha.appendChild(colValor);
            linha.appendChild(colMotivo);
            tabela.appendChild(linha);
        });
    } catch (erro) {
        console.error("Erro ao buscar despesas:", erro);
        alert("Não foi possível carregar as despesas!");
    }
}

formulario.addEventListener("submit", async function(event) {
    event.preventDefault();

    const dados = {
        motivo: motivo.value.trim(),
        valor: Number(valor.value),
        data_saida: data_saida.value
    };

    try {
        const resposta = await fetch(api_url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });

        if (!resposta.ok) {
            const mensagem = await resposta.text();
            throw new Error(mensagem || "Erro ao cadastrar despesa");
        }

        await resposta.json();
        formulario.reset();
        document.querySelector(".seg_tel").style.display = "none";
        await carregar();
    } catch (erro) {
        console.error("Erro ao cadastrar:", erro);
        alert("Não foi possível cadastrar! Verifique o console.");
    }
});

carregar();
