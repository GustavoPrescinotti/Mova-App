// Importa a biblioteca React.
import React from 'react';
// Importa o componente base de formulário para criação e edição de exercícios.
import ExercicioForm from '../components/ExercicioForm/ExercicioForm';
// Importa o serviço que dispara a requisição de cadastro no backend.
import { createExercise } from '../services/fisioterapeuta/exercicios';

// Tela de cadastro de novos exercícios no catálogo do fisioterapeuta.
export default function CadastrarExercicio({ navigation }) {
    return (
        // Renderiza o formulário configurado com a ação de criação e título correspondente.
        <ExercicioForm
            navigation={navigation}
            onSubmit={createExercise}
            title="Cadastrar exercício"
        />
    );
}
