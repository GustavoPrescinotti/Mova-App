import React, { useCallback, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { getUserProfile } from '../../services/usuario/perfil';

export default function ProfileAvatar({ size = 40, color = '#0867CF' }) {
    const [photo, setPhoto] = useState(null);

    useFocusEffect(
        useCallback(() => {
            let isActive = true;

            getUserProfile()
                .then((profile) => {
                    if (isActive) setPhoto(profile?.foto_perfil || null);
                })
                .catch(() => {
                    if (isActive) setPhoto(null);
                });

            return () => {
                isActive = false;
            };
        }, []),
    );

    return (
        <View
            style={[
                styles.avatar,
                { width: size, height: size, borderRadius: size / 2 },
            ]}
        >
            {photo ? (
                <Image
                    onError={() => setPhoto(null)}
                    source={{ uri: photo }}
                    style={styles.image}
                />
            ) : (
                <Feather color={color} name="user" size={Math.round(size * 0.48)} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    avatar: {
        alignItems: 'center',
        backgroundColor: '#E8F2FF',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    image: {
        height: '100%',
        width: '100%',
        resizeMode: 'cover',
    },
});
