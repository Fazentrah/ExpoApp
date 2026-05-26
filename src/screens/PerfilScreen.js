import { View, Text, FlatList, Button } from 'react-native';

export default function HomeScreen({ navigation }) {

    const productos = [
        { id: 1, nombre: 'Mouse' },
        { id: 2, nombre: 'Teclado' },
        { id: 3, nombre: 'Monitor' }
    ];

    return (
        <View>

            <Text>Home Screen</Text>

            <Button
                title="Ir a Perfil"
                onPress={() =>
                    navigation.navigate('Perfil', {
                        nombre: 'Fabrizio',
                        edad: 21
                    })
                }
            />

            <FlatList
                data={productos}

                keyExtractor={(item) => item.id.toString()}

                renderItem={({ item }) => (
                    <Button
                        title={item.nombre}
                        onPress={() =>
                            navigation.navigate('Perfil', {
                                nombre: 'Fabrizio',
                                edad: 21,
                                producto: item.nombre
                            })
                        }
                    />
                )}
            />

        </View>
    );
}