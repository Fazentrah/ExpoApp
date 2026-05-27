import { View, Text, Button } from 'react-native';

export default function HomeScreen({ navigation }) {

    return (
        <View>

            <Text>Home Screen</Text>

            <Button
                title="Mouse"
                onPress={() =>
                    navigation.navigate('Product', {
                        nombre: 'Mouse',
                        precio: 5000,
                        descripcion: 'Mouse gamer RGB'
                    })
                }
            />

            <Button
                title="Teclado"
                onPress={() =>
                    navigation.navigate('Product', {
                        nombre: 'Teclado',
                        precio: 12000,
                        descripcion: 'Teclado mecánico'
                    })
                }
            />

            <Button
                title="Monitor"
                onPress={() =>
                    navigation.navigate('Product', {
                        nombre: 'Monitor',
                        precio: 80000,
                        descripcion: 'Monitor 24 pulgadas'
                    })
                }
            />

        </View>
    );
}