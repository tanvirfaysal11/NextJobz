import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Jobz = () => {
    return (
        <View style={styles.container}>
            <Text>Jobz</Text>
        </View>
    )
}

export default Jobz

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
})