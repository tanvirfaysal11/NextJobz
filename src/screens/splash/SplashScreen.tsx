import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';

type SplashNav = NativeStackNavigationProp<
    RootStackParamList,
    'Splash'
>;

const SplashScreen = () => {
    const navigation = useNavigation<SplashNav>();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.replace('MainTabs'); // ✅ correct
        }, 2000);

        return () => clearTimeout(timer);
    }, [navigation]);

    return (
        <View style={styles.container}>
            <Text>SplashScreen</Text>
        </View>
    );
};

export default SplashScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});