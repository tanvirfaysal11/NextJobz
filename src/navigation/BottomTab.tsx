import React, { useCallback } from 'react';
import { Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator, BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// constants
import { COLORS } from '../constants/colors';
import { FONTS } from '../utils/constant';
import { moderateScale, RF } from '../utils/responsive';

// Screens
import Home from '../screens/main/home/HomeScreen';
import Profile from '../screens/main/profile/ProfileScreen';
import Jobz from '../screens/main/jobz/JobzScreen';
import Dashboard from '../screens/main/dashboard/DashboardScreen';
import More from '../screens/main/more/MoreScreen';

// SVG Icons Imports
import HomeIcon from '../assets/svg/home-icon.svg';
import HomeOutlineIcon from '../assets/svg/home-outline-icon.svg';
import ProfileIcon from '../assets/svg/profile-icon.svg';
import ProfileOutlineIcon from '../assets/svg/profile-outline-icon.svg';
import JobIcon from '../assets/svg/jobz-icon.svg';
import JobOutlineIcon from '../assets/svg/job-outline-icon.svg';
import DashboardIcon from '../assets/svg/dashboard-icon.svg';
import DashboardOutlineIcon from '../assets/svg/dashboard-outline-icon.svg';
import MoreIcon from '../assets/svg/more-icon.svg';
import MoreOutlineIcon from '../assets/svg/more-outline-icon.svg';

// --- Types ---
export type BottomTabNavigatorParamList = {
    Home: undefined;
    Profile: undefined;
    Jobz: undefined;
    Dashboard: undefined;
    More: undefined;
};

type TabConfig = {
    name: keyof BottomTabNavigatorParamList;
    label: string;
    component: React.ComponentType<any>;
    icons: {
        filled: React.ComponentType<any>;
        outline: React.ComponentType<any>;
    };
};

// --- Tab Screens Config ---
const TAB_SCREENS: TabConfig[] = [
    {
        name: 'Home',
        label: 'Home',
        component: Home,
        icons: { filled: HomeIcon, outline: HomeOutlineIcon },
    },
    {
        name: 'Profile',
        label: 'Profile',
        component: Profile,
        icons: { filled: ProfileIcon, outline: ProfileOutlineIcon },
    },
    {
        name: 'Jobz',
        label: 'Jobz',
        component: Jobz,
        icons: { filled: JobIcon, outline: JobOutlineIcon },
    },
    {
        name: 'Dashboard',
        label: 'Dashboard',
        component: Dashboard,
        icons: { filled: DashboardIcon, outline: DashboardOutlineIcon },
    },
    {
        name: 'More',
        label: 'More',
        component: More,
        icons: { filled: MoreIcon, outline: MoreOutlineIcon },
    },
];

const Tab = createBottomTabNavigator<BottomTabNavigatorParamList>();

// --- Tab Bar Label ---
const TabBarLabel: React.FC<{ focused: boolean; color: string; label: string }> = React.memo(
    ({ focused, color, label }) => (
        <Text
            style={[
                styles.tabBarLabel,
                { color },
                focused && styles.tabBarLabelFocused,
            ]}
        >
            {label}
        </Text>
    )
);

// --- Tab Bar Icon ---
const TabBarIcon: React.FC<{
    focused: boolean;
    color: string;
    icon: TabConfig['icons'];
    size?: number;
}> = React.memo(({ focused, color, icon, size = RF(22) }) => {
    const IconComponent = focused ? icon.filled : icon.outline;
    return <IconComponent width={size} height={size} color={color} />;
});

// --- Get Tab Bar Icon Option ---
const getTabBarIcon = (tab: TabConfig) =>
    ({ focused, color }: { focused: boolean; color: string }) => (
        <TabBarIcon focused={focused} color={color} icon={tab.icons} />
    );

// --- Get Tab Bar Label Option ---
const getTabBarLabel = (label: string) =>
    ({ focused, color }: { focused: boolean; color: string }) => (
        <TabBarLabel focused={focused} color={color} label={label} />
    );

// --- Gradient Background for Tab Bar ---
// const GradientBackground: React.FC = () => (
//   <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
//     <Defs>
//       <SvgGradient id="grad" x1="0" y1="0" x2="0" y2="1">
//         <Stop offset="0%" stopColor="#8a66ff" />
//         <Stop offset="100%" stopColor="#693ff4" />
//       </SvgGradient>
//     </Defs>
//     <Rect width="100%" height="100%" fill="url(#grad)" rx={moderateScale(16)} />
//   </Svg>
// );

// --- Main Bottom Tab Navigator ---
const BottomTabNavigator: React.FC = () => {
    const insets = useSafeAreaInsets();

    // --- Tab Bar Screen Options ---
    const screenOptions = useCallback(
        (): BottomTabNavigationOptions => {
            return {
                headerShown: false,
                tabBarShowLabel: true,
                tabBarActiveTintColor: '#FFFFFF',
                tabBarInactiveTintColor: '#E8E2FC',
                tabBarHideOnKeyboard: true,
                tabBarStyle: [
                    styles.tabBar,
                    {
                        paddingTop: moderateScale(6),
                        height: insets.bottom > 0 ? insets.bottom + moderateScale(50) : moderateScale(56),
                        bottom: insets.bottom > 0 ? insets.bottom : moderateScale(12),
                    },
                ],
                // tabBarBackground: () => (
                //   <View style={{ flex: 1 }}>
                //     <GradientBackground />
                //   </View>
                // ),
            };
        },
        [insets]
    );

    return (
        <Tab.Navigator initialRouteName="Home" screenOptions={screenOptions}>
            {TAB_SCREENS.map(tab => (
                <Tab.Screen
                    key={tab.name}
                    name={tab.name}
                    component={tab.component}
                    options={{
                        tabBarLabel: getTabBarLabel(tab.label),
                        tabBarIcon: getTabBarIcon(tab),
                    }}
                />
            ))}
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        position: 'absolute',
        paddingHorizontal: moderateScale(4),
        marginHorizontal: moderateScale(12),
        backgroundColor: COLORS.primary,
        borderTopWidth: 0,
        borderRadius: moderateScale(20),
        borderCurve: 'continuous',
        overflow: 'hidden',
        height: 'auto',
        minHeight: moderateScale(62),
        maxHeight: moderateScale(65),
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: moderateScale(20),
        elevation: moderateScale(8),
    },
    tabBarLabel: {
        width: '100%',
        fontSize: RF(10),
        letterSpacing: moderateScale(0.2),
        fontFamily: FONTS.medium,
        color: '#e8e2fc',
        textAlign: 'center',
    },
    tabBarLabelFocused: {
        width: '100%',
        fontSize: RF(10),
        fontFamily: FONTS.bold,
        letterSpacing: moderateScale(0.1),
        color: '#FFFFFF',
        textAlign: 'center',
    },
});

export default BottomTabNavigator;
