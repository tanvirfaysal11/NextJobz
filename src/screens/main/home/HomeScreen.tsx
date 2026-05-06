import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { FlashList } from '@shopify/flash-list';
import { SafeAreaView } from 'react-native-safe-area-context';

const Home = () => {
    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
            <View style={{ alignItems: 'center' }}>
                <Text>Home</Text>
            </View>
            <FlashList
                data={Array.from({ length: 2000 }, (_, i) => `Item ${i + 1}`)}
                drawDistance={50}
                renderItem={({ item }) => <Text>{item}</Text>}
                keyExtractor={(item) => item.toString()}
                contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 16, paddingBottom: 120 }}
            />
        </SafeAreaView>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})