const adicionar = document.getElementById("add_tran");
adicionar.addEventListener("click", function() {
    document.querySelector('.seg_tel').style.display = "flex";
});

const formulario = document.getElementById("form_entrada");
const motivoInput = document.getElementById("tipo"); // No HTML o id do input é "tipo"
const valorInput = document.getElementById("valor");
const dataInput = document.getElementById("data");   // No HTML o id do input é "data"
const tabela = document.getElementById("novas_saídas");
const api_url = "https://onrender.com";

function formatarValor(valor) {
    return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarData(data) {
    if (!data) return "";
    // O LocalDate do Java geralmente vem no formato "YYYY-MM-DD"
    const [ano, mes, dia] = String(data).split("-");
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

            // Usando os nomes exatos da entidade Java: data_saida, valor e motivo
            colData.textContent = formatarData(despesa.data_saida);
            colValor.textContent = formatarValor(despesa.valor);
            colMotivo.textContent = despesa.motivo;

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

    // Chaves exatamente iguais aos atributos da classe Despesas.java
    const dados = {
        motivo: motivoInput.value.trim(),
        valor: Number(valorInput.value),
        data_saida: dataInput.value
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
        
        // Limpa, fecha o modal e atualiza a tabela sem mostrar alert
        formulario.reset();
        document.querySelector(".seg_tel").style.display = "none";
        await carregar();
    } catch (erro) {
        console.error("Erro ao cadastrar:", erro);
        alert("Não foi possível cadastrar! Verifique o console.");
    }
});

carregar();
