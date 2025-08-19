// Seleciona elementos do DOM
const tbody = document.querySelector("tbody");
const descItem = document.querySelector("#desc");
const amount = document.querySelector("#amount");
const type = document.querySelector("#type");
const btnNew = document.querySelector("#btnNew");

const incomes = document.querySelector(".incomes");
const expenses = document.querySelector(".expenses");
const total = document.querySelector(".total");

// Carrega os dados salvos no localStorage
let items = getItensBD();

// Frases educativas divididas por categoria
const mensagens = {
  alimentacao: ["Planejar refeições evita desperdício e ajuda o bolso.", "A escolha de alimentos locais movimenta a economia da sua região.", "A fome é um problema social: desperdiçar menos é um ato de cidadania."],
  transporte: ["Usar transporte coletivo ajuda a economizar e reduz impactos ambientais.", "Andar a pé ou de bicicleta economiza dinheiro e melhora a saúde.", "Os custos de transporte variam entre regiões: é também um tema de geografia econômica."],
  lazer: ["Diferencie desejo de necessidade: o consumo consciente começa aqui.", "A indústria cultural influencia nossos hábitos de compra, reflita antes de gastar.", "Momentos de lazer são importantes, mas cabem melhor dentro de um planejamento."],
  educacao: ["Investir em educação é sempre um gasto que gera oportunidades.", "O conhecimento é um patrimônio que ninguém pode tirar de você.", "Educação financeira começa aprendendo a organizar os próprios recursos."],
  contas: ["Pequenas economias em água e energia ajudam tanto a família quanto o planeta.", "Controlar gastos fixos é o primeiro passo para equilibrar o orçamento.", "O acesso à energia e internet está ligado à cidadania no mundo moderno."]
};

// Toast do Bootstrap (alerta educativo)
const toastEl = document.getElementById("toastMsg");
const toast = new bootstrap.Toast(toastEl);

// Função ao clicar no botão "Incluir"
btnNew.onclick = () => {
  if (descItem.value === "" || amount.value === "" || type.value === "") {
    return alert("Preencha todos os campos!");
  }

  // Adiciona novo item no array
  items.push({
    desc: descItem.value,
    amount: Number(Math.abs(amount.value)).toFixed(2),
    type: type.value,
  });

  // Salva no localStorage
  setItensBD();
  // Recarrega tabela
  loadItens();

  // Identifica categoria da frase
  let categoria;
  if (type.value === "Entrada") {
    categoria = "educacao"; // entradas ligadas a "investimento"
  } else {
    const desc = descItem.value.toLowerCase();
    if (desc.includes("mercado") || desc.includes("comida")) categoria = "alimentacao";
    else if (desc.includes("uber") || desc.includes("ônibus")) categoria = "transporte";
    else if (desc.includes("shopping") || desc.includes("cinema")) categoria = "lazer";
    else if (desc.includes("conta") || desc.includes("energia") || desc.includes("aluguel")) categoria = "contas";
    else categoria = "lazer"; // padrão
  }

  // Sorteia uma frase da categoria
  const frases = mensagens[categoria];
  const frase = frases[Math.floor(Math.random() * frases.length)];
  document.getElementById("toast-text").innerText = frase;
  toast.show();

  // Limpa os inputs
  descItem.value = "";
  amount.value = "";
  type.value = "";
};

// Excluir item da lista
function deleteItem(index) {
  items.splice(index, 1);
  setItensBD();
  loadItens();
}

// Inserir item na tabela
function insertItem(item, index) {
  let tr = document.createElement("tr");

  tr.innerHTML = `
    <td>${item.desc}</td>
    <td>R$ ${item.amount}</td>
    <td class="columnType">${
      item.type === "Entrada"
        ? '<i class="bx bxs-chevron-up-circle"></i>'
        : '<i class="bx bxs-chevron-down-circle"></i>'
    }</td>
    <td class="columnAction">
      <button onclick="deleteItem(${index})"><i class='bx bx-trash'></i></button>
    </td>
  `;

  tbody.appendChild(tr);
}

// Carregar todos os itens
function loadItens() {
  items = getItensBD();
  tbody.innerHTML = "";
  items.forEach((item, index) => insertItem(item, index));
  getTotals();
}

// Calcular totais
function getTotals() {
  const amountIncomes = items
    .filter((item) => item.type === "Entrada")
    .map((t) => Number(t.amount));

  const amountExpenses = items
    .filter((item) => item.type === "Saída")
    .map((t) => Number(t.amount));

  const totalIncomes = amountIncomes.reduce((a, b) => a + b, 0).toFixed(2);
  const totalExpenses = Math.abs(amountExpenses.reduce((a, b) => a + b, 0)).toFixed(2);
  const totalItems = (totalIncomes - totalExpenses).toFixed(2);

  incomes.innerText = totalIncomes;
  expenses.innerText = totalExpenses;
  total.innerText = totalItems;
}

// Funções para manipular localStorage
function getItensBD() {
  return JSON.parse(localStorage.getItem("db_items")) ?? [];
}

function setItensBD() {
  localStorage.setItem("db_items", JSON.stringify(items));
}

// Inicializa tabela ao abrir a página
loadItens();
