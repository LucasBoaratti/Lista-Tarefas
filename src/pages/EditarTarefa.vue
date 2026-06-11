<script setup lang="js">
    import { onMounted, ref } from 'vue';
    import { z } from 'zod';
    import { useRouter } from 'vue-router';

    const router = useRouter();

    const tarefas = ref(JSON.parse(localStorage.getItem("tarefas") || "[]"));

    const nome = ref("");
    const descricao = ref("");
    const responsavel = ref("");
    const dataCriacao = ref("");
    const dataEntrega = ref("");

    const erroNome = ref("");
    const erroDescricao = ref("");
    const erroResponsavel = ref("");
    const erroDataCriacao = ref("");
    const erroDataEntrega = ref("");

    const dataHoje = new Date();

    // Schema de validação
    const schemaTarefas = z.object({
        nome: z.string()
            .min(1, "O nome da tarefa não pode ser vazio.")
            .max(30, "O nome da tarefa não pode ultrapassar 30 caracteres."),
        descricao: z.string()
            .min(1, "A descrição não pode ser vazia.")
            .max(500, "A descrição não pode ultrapassar 500 caracteres."),
        responsavel: z.string()
            .min(1, "O nome do responsável não pode ser vazio.")
            .max(20, "O nome do responsavel não pode ultrapassar 20 caracteres."),
        dataCriacao: z.coerce.date()
            .min(dataHoje, "A data de criação não pode ser no passado."),
        dataEntrega: z.coerce.date()
            .min(dataHoje, "A data de entrega não pode ser no passado."),
    }).refine((data) => data.dataEntrega > data.dataCriacao, {
        message: "A data de entrega deve ser posterior à data de criação.",
    });

    // Função de validação de dados
    function validacaoFormulario() {
        // Validação de dados com o zote
        const resultados = schemaTarefas.safeParse({
            nome: nome.value,
            descricao: descricao.value,
            responsavel: responsavel.value,
            dataCriacao: dataCriacao.value,
            dataEntrega: dataEntrega.value,
        });

        // Se as validações falharem, exibe os erros
        if (!resultados.success) {
            const erros = resultados.error.flatten().fieldErrors;

            erroNome.value = erros.nome?.[0] || "";
            erroDescricao.value = erros.descricao?.[0] || "";
            erroResponsavel.value = erros.responsavel?.[0] || "";
            erroDataCriacao.value = erros.dataCriacao?.[0] || "";
            erroDataEntrega.value = erros.dataEntrega?.[0] || "";

            return false;
        }

        // Limpa os erros se a validação passar
        erroNome.value = "";
        erroDescricao.value = "";
        erroResponsavel.value = "";
        erroDataCriacao.value = "";
        erroDataEntrega.value = "";

        return true;
    }

    // Função de criar tarefa e salvar no localstorage
    function editarTarefa() {
        // Chamando a função de validação e verificando se as validações passaram
        if (!validacaoFormulario()) {
            return;
        }

        const tarefas = JSON.parse(localStorage.getItem("tarefas") || "[]");
        const id = localStorage.getItem("id");

        const index = tarefas.findIndex(t => String(t.id) === String(id));
        if (index !== -1) {
            tarefas[index] = {
                id: tarefas[index].id,
                nome: nome.value,
                descricao: descricao.value,
                responsavel: responsavel.value,
                dataCriacao: dataCriacao.value,
                dataEntrega: dataEntrega.value,
            };
        }

        localStorage.setItem("tarefas", JSON.stringify(tarefas));
        alert("Tarefa editada com sucesso!");

        router.push("/");
    }

    // Renderizando as informações da tarefa a ser editada
    onMounted(() => {
        nome.value = localStorage.getItem("nome") || "";
        descricao.value = localStorage.getItem("descricao") || "";
        responsavel.value = localStorage.getItem("responsavel") || "";
        dataCriacao.value = localStorage.getItem("dataCriacao") || "";
        dataEntrega.value = localStorage.getItem("dataEntrega") || "";
    });
</script>

<template>
    <section class="container-formulario">
        <form method="post" class="formulario">
            <h1 class="titulo-tarefa">Editar tarefa</h1>

            <label for="nome" class="label">Nome da tarefa:</label>
            <input type="text" name="nome" id="nome" class="input" v-model="nome" placeholder="Nome da tarefa...">
            <p class="erro">{{ erroNome }}</p>

            <label for="descricao" class="label">Descrição:</label>
            <textarea name="descricao" id="descricao" class="input" v-model="descricao" placeholder="Descreva a tarefa..."></textarea>
            <p class="erro">{{ erroDescricao }}</p>

            <label for="responsavel" class="label">Responsável:</label>
            <input type="text" name="responsavel" id="responsavel" class="input" v-model="responsavel" placeholder="Responsável pela tarefa...">
            <p class="erro">{{ erroResponsavel }}</p>

            <label for="dataCriacao" class="label">Data de criação:</label>
            <input type="date" name="dataCriacao" id="dataCriacao" class="input" v-model="dataCriacao">
            <p class="erro">{{ erroDataCriacao }}</p>

            <label for="dataEntrega" class="label">Data de entrega:</label>
            <input type="date" name="dataEntrega" id="dataEntrega" class="input" v-model="dataEntrega">
            <p class="erro">{{ erroDataEntrega }}</p>

            <div class="botoes">
                <router-link to="/"><button type="button" class="botao">Voltar</button></router-link>
                <button type="button" class="botao" @click="editarTarefa()">Editar</button>
            </div>
        </form>
    </section>
</template>

<style lang="css" scoped>
    .container-formulario {
        display: flex;
        justify-content: center;
        align-items: center;
        margin: 2rem 0;
    }

    .formulario {
        display: flex;
        flex-direction: column;
        justify-content: center;
        background-color: #00bfff;
        padding: 1.5rem;
        border: none;
        border-radius: 25px;
        color: #000;
        width: 31rem;
    }

    .titulo-tarefa {
        text-align: center;
        margin-bottom: 1rem;
    }

    .label {
        font-size: 1.2rem;
        margin-bottom: 0.2rem;
    }

    .input {
        width: 100%;
        margin-bottom: 0.5rem;
        border: none;
        padding: 5px;
        font-size: 1rem;
        border-radius: 10px;
    }

    #descricao {
        resize: vertical;
    }

    .erro {
        color: #000;
        font-size: 0.9rem;
        font: bolder;
        margin-bottom: 0.5rem;
    }

    .botoes {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 1rem;
        gap: 3rem;
    }

    .botao {
        width: 4rem;
        padding: 7px;
        border: none;
        border-radius: 15px;
        background-color: #172AC5;
        color: #fff;
        font-size: 1rem;
        cursor: pointer;
    }

    .botao:active {
        background-color: #fff;
        transition-duration: 0.3s;
        color: #000;
    }
</style>