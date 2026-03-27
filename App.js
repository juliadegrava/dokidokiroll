import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image } from 'react-native';

export default function App() {
    const lista = [
        {
            id: '1',
            nome: 'Naruto Shippuden',
            image: 'https://m.media-amazon.com/images/M/MV5BNTk3MDA1ZjAtNTRhYS00YzNiLTgwOGEtYWRmYTQ3NjA0NTAwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
        },
        {
            id: '2',
            nome: 'Jujutsu Kaisen',
            image: 'https://infinitasvidas.wordpress.com/wp-content/uploads/2021/03/poster-jujutsu-kaisen.png',
        },
        {
            id: '3',
            nome: 'Haikyuu!!',
            image: 'https://m.media-amazon.com/images/M/MV5BYjYxMWFlYTAtYTk0YS00NTMxLWJjNTQtM2E0NjdhYTRhNzE4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
        },
        {
            id: '4',
            nome: 'Kimetsu no Yaiba',
            image: 'https://br.web.img3.acsta.net/pictures/19/09/18/13/46/0198270.jpg',
        },
        {
            id: '5',
            nome: 'Vinland Saga',
            image: 'https://br.web.img2.acsta.net/c_310_420/pictures/19/09/16/17/09/4903250.jpg',
        },
        {
            id: '6',
            nome: 'Dororo',
            image: 'https://m.media-amazon.com/images/M/MV5BYzk2ODAyZjctNjExNS00ZDk0LWE1ZDMtZmIyNzI2NjNjNjllXkEyXkFqcGc@._V1_.jpg',
        },
        {
            id: '7',
            nome: 'Fullmetal Alchemist: Brotherhood',
            image: 'https://static.wikia.nocookie.net/fma/images/c/cd/FMAB.jpg/revision/latest?cb=20190928022419&path-prefix=pt-br',
        },
        {
            id: '8',
            nome: 'Cowboy Bebop',
            image: 'https://m.media-amazon.com/images/M/MV5BMTU3ZTdiOGQtYmYwYy00OGM5LThmNjMtZGJmNTVlZjk1ZmEyXkEyXkFqcGc@._V1_.jpg',
        },
        {
            id: '9',
            nome: 'Banana Fish',
            image: 'https://m.media-amazon.com/images/M/MV5BY2Q0NDUyZmEtMjBmMC00YWMxLWJkN2UtNDc4OGY5ZjEzMzA2XkEyXkFqcGc@._V1_.jpg',
        },
        {
            id: '10',
            nome: 'Chainsaw Man',
            image: 'https://m.media-amazon.com/images/M/MV5BZmMzNGVhODktYmU5MS00MDg1LThlNTEtNTMyYTg5MDA0Njk4XkEyXkFqcGc@._V1_.jpg',
        },
        {
            id: '11',
            nome: 'Death Note',
            image: 'https://m.media-amazon.com/images/M/MV5BYTgyZDhmMTEtZDFhNi00MTc4LTg3NjUtYWJlNGE5Mzk2NzMxXkEyXkFqcGc@._V1_.jpg',
        },
        {
            id: '12',
            nome: 'Hunter x Hunter',
            image: 'https://m.media-amazon.com/images/M/MV5BYzYxOTlkYzctNGY2MC00MjNjLWIxOWMtY2QwYjcxZWIwMmEwXkEyXkFqcGc@._V1_QL75_UY281_CR4,0,190,281_.jpg',
        },
        {
            id: '13',
            nome: 'Dragon Ball Z',
            image: 'https://m.media-amazon.com/images/M/MV5BNmFiM2FkYTYtY2FiOS00ZWJkLTkyOTgtNmFmODI4NjcwNDgzXkEyXkFqcGc@._V1_.jpg',
        },
        {
            id: '14',
            nome: 'Shingeki no Kyojin',
            image: 'https://m.media-amazon.com/images/M/MV5BZjliODY5MzQtMmViZC00MTZmLWFhMWMtMjMwM2I3OGY1MTRiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
        },
        {
            id: '15',
            nome: 'One Punch Man',
            image: 'https://m.media-amazon.com/images/M/MV5BNzMwOGQ5MWItNzE3My00ZDYyLTk4NzAtZWIyYWI0NTZhYzY0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
        },
    ];

    function clicarItem(item) {
        alert('Você clicou em: ' + item.nome);
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerRow}>
                    <Image source={require('./assets/logo.png')} style={styles.logo} />
                    <Text style={styles.titulo}>DokiDokiroll</Text>
                </View>
                <Text style={styles.subtitulo}>Biblioteca de Animes</Text>
            </View>
            <FlatList
                data={lista}
                keyExtractor={(item) => item.id}
                numColumns={3}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.card} onPress={() => clicarItem(item)}>
                        <Image source={{ uri: item.image }} style={styles.cardImage} />
                        <Text style={styles.cardTitle}>{item.nome}</Text>
                    </TouchableOpacity>
                )}
            />

            <StatusBar style="light" />
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: '#A0C888',
        marginTop: -50,
        paddingTop: 90,
        paddingBottom: 10,
        width: '100%',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 10,
    },
    logo: {
        width: 50,
        height: 50,
        marginLeft: 18,
    },
    container: {
        flex: 1,
        backgroundColor: '#261E24',
        paddingTop: 40,
    },
    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        fontFamily: 'Tilt Warp, cursive',
    },
    subtitulo: {
        fontSize: 16,
        color: '#fff',
        marginTop: 4,
        textAlign: 'center',
    },
    list: {
        paddingHorizontal: 12,
        paddingTop: 25,
        paddingBottom: 20,
    },
    row: {
        justifyContent: 'space-between',
        marginBottom: 12,
    },

    card: {
        width: '30%',
    },

    cardImage: {
        width: '100%',
        height: 165,
        borderStyle: 'solid',
        borderWidth: 2,
        borderColor: '#F2C2CE',
        borderRadius: 5,
    },

    cardTitle: {
        marginTop: 8,
        marginBottom: 12,
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 12,
        textAlign: 'center',
        paddingHorizontal: 4,
    },
});
