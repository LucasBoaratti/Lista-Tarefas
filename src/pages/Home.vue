<script setup lang="js">
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';

    const router = useRouter();

    // Buscando os dados no localstorage
    const tarefas = ref(JSON.parse(localStorage.getItem("tarefas") || "[]"));

    // Função de formatação de datas
    function formatarData(date) {
        const data = new Date(date);

        const dia = String(data.getDate()).padStart(2, "0");
        const mes = String(data.getMonth() + 1).padStart(2, "0");
        const ano = String(data.getFullYear());

        return `${dia}/${mes}/${ano}`;
    }

    // Função de editar tarefas
    function editarTarefa(tarefa) {
        localStorage.setItem("id", tarefa.id);
        localStorage.setItem("nome", tarefa.nome);
        localStorage.setItem("descricao", tarefa.descricao);
        localStorage.setItem("responsavel", tarefa.responsavel);
        localStorage.setItem("dataCriacao", tarefa.dataCriacao);
        localStorage.setItem("dataEntrega", tarefa.dataEntrega);

        router.push(`/editarTarefa/${tarefa.id}`);
    }

    // Função de deletar tarefas
    function deletarTarefa(id) {
        if (!confirm("Você tem certeza que deseja deletar essa tarefa?")) {
            return;
        }

        tarefas.value = tarefas.value.filter(tarefa => tarefa.id !== id);
        localStorage.setItem("tarefas", JSON.stringify(tarefas.value));
        localStorage.removeItem("id");
        localStorage.removeItem("nome");
        localStorage.removeItem("descricao");
        localStorage.removeItem("responsavel");
        localStorage.removeItem("dataCriacao");
        localStorage.removeItem("dataEntrega");
        
        alert("Tarefa deletada com sucesso!");
    }
</script>

<template>
    <h1 class="tituloHome">Sua lista de tarefas</h1>
    <div class="botao">
        <router-link to="/criarTarefa"><button type="button" class="botaoCriar">Criar tarefa</button></router-link>
    </div>
    <section class="container-tarefas">
        <div class="tarefas" v-for="tarefa in tarefas">
            <h2 class="nome">{{ tarefa.nome }}</h2>
            <p class="descricao">Descrição: {{ tarefa.descricao }}</p>
            <p class="responsavel">Responsável: {{ tarefa.responsavel }}</p>
            <p class="dataCriacao">Data de criação: {{ formatarData(tarefa.dataCriacao) }}</p>
            <p class="dataEntrega">Data de entrega: {{ formatarData(tarefa.dataEntrega) }}</p>

            <div class="botoes">
                <button type="button" class="botaoEditar" @click="editarTarefa(tarefa)">Editar</button>
                <button type="button" class="botaoDeletar" @click="deletarTarefa(tarefa.id)">Deletar</button>
            </div>
        </div>
    </section>
</template>

<style lang="css" scoped>
    .tituloHome {
        margin: 1.5rem 0;
        text-align: center;
    }

    .botao {
        display: flex;
        justify-content: center;
    }

    .botaoCriar {
        background-color: #ff69b4;
        padding: 10px;
        font-size: 1rem;
        color: #000;
        border: none;
        border-radius: 20px;
        cursor: pointer;
        transition-duration: 0.2s;
    }

    .botaoCriar:active {
        background-color: #fff;
    }

    .container-tarefas {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        justify-content: center;
        gap: 20px;
        margin: 2rem 1.5rem;
    }

    .tarefas {
        background-color: #b22222;
        padding: 20px;
        border: none;
        border-radius: 25px;
        max-width: 25rem;
    }

    .nome {
        text-align: center;
        margin-bottom: 1rem;
    }

    .descricao, .responsavel, .dataCriacao, .dataEntrega {
        margin-bottom: 0.5rem;
        font-size: 1rem;
    }

    .botoes {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 1.2rem;
        gap: 3rem;
    }

    .botaoEditar, .botaoDeletar {
        width: 4.5rem;
        padding: 9px;
        font-size: 1rem;
        border-radius: 15px;
        border: none;
        background-color: #191970;
        color: #fff;
        cursor: pointer;
    }

    .botaoEditar:active, .botaoDeletar:active {
        background-color: lawngreen;
        transition-duration: 0.3s;
        color: #000;
    }
</style>