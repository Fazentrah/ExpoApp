import { View, Text, Button } from 'react-native';


export default function PerfilScreen(navegation) {
    return (
        <View>
            <Text>Perfil</Text>
            <Text>Nombre:Fabri</Text>
            <Text>Edad:21</Text>



            <Button
                title="Volver"
                onPress={() => navigation.goBack()}
            />

        </View>
    );
}