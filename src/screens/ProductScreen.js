import { View, Text, Button } from 'react-native';

export default function ProductScreen({ route, navigation }) {

    const { nombre, precio, descripcion } = route.params;

    return (
        <View>

            <Text>Detalle del producto</Text>

            <Text>Nombre: {nombre}</Text>
            <Text>Precio: {precio}</Text>
            <Text>Descripción: {descripcion}</Text>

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

            <Button
                title="Volver"
                onPress={() => navigation.goBack()}
            />

        </View>
    );
}