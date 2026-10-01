import React from 'react';
import ExercicioForm from '../components/ExercicioForm/ExercicioForm';

export default function CadastrarExercicio({ navigation }) {
    return (
        <ExercicioForm
            navigation={navigation}
            title="Cadastrar exercício"
        />
    );
}
