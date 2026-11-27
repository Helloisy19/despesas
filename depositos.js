const adicionar = document.getElementById("add_tran");
adicionar.addEventListener("click", function() {
    document.querySelector('.seg_tel').style.display = "flex";
});

const formulario = document.getElementById("form_entrada");
const tipo = document.getElementById("tipo");     
const valor = document.getElementById("valor");
const data = document.getElementById("data");     
const tabela = document.getElementById("novas_saídas");
const api_url = "https://onrender.com/tesouraria/despesas";

function formatarValor(valor) {
    return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarData(data) {
    if (!data) return "";
    const dataLimpa = data.split("T")[0];
    const [ano, mes, dia] = dataLimpa.split("-");
    return `${dia}/${mes}/${ano}`;
}

async function carregar() {
    try {
        const resposta = await fetch(api_url);
        if (!resposta.ok) {
            throw new Error("Erro ao buscar despesas");
        }
        const despesas = await resposta.json();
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
            const colMotivo = document.createElement("td");

            colData.textContent = formatarData(despesa.data);
            colValor.textContent = formatarValor(despesa.valor);
            colMotivo.textContent = despesa.tipo || despesa.motivo;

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
        tipo: tipo.value.trim(),
        valor: Number(valor.value),
        data: data.value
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

        const despesaSalva = await resposta.json();
        console.log("Despesa cadastrada:", despesaSalva);
        /*alert("Despesa cadastrada com sucesso!");*/
        
        formulario.reset();
        document.querySelector(".seg_tel").style.display = "none";
        await carregar();
    } catch (erro) {
        console.error("Erro ao cadastrar:", erro);
        alert("Não foi possível cadastrar! Verifique o console.");
    }
});

carregar();
