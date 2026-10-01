import React from 'react';
import ExercicioForm from '../components/ExercicioForm/ExercicioForm';
import { createExercise } from '../services/fisioterapeuta/exercicios';

export default function CadastrarExercicio({ navigation }) {
    return (
        <ExercicioForm
            navigation={navigation}
            onSubmit={createExercise}
            title="Cadastrar exercício"
        />
    );
}
