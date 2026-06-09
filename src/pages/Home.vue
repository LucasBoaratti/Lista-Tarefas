<script setup lang="js">
</script>

<template>
    <h1 class="tituloHome">Sua lista de tarefas</h1>
    <div class="botao">
        <button type="button" class="botaoCriar">Criar tarefa</button>
    </div>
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
</style>