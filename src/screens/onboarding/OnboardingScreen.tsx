import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const OnboardingScreen = () => {
    return (
        <View style={styles.container}>
            <Text>OnboardingScreen</Text>
        </View>
    )
}

export default OnboardingScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
})