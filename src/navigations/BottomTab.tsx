/* eslint-disable react/no-unstable-nested-components */
import {createMaterialBottomTabNavigator} from '@react-navigation/material-bottom-tabs';
import React from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {COLORS} from '../common/constant/Themes';
import HomeMainIndex from '../modules/home/HomeMainIndex';
import {useRootStore} from '../stores/rootStore';

const {Navigator, Screen} = createMaterialBottomTabNavigator<any>();
const BottomTab = () => {
  const {bottom} = useSafeAreaInsets();
  const {userInfo} = useRootStore();

  return (
    <Navigator
      sceneAnimationEnabled={true}
      initialRouteName="BottomTab"
      activeColor={COLORS.primary}
      inactiveColor={COLORS.graySubText}
      barStyle={{backgroundColor: COLORS.lightGray3}}
      safeAreaInsets={{bottom}}
      labeled={true}
      shifting={false}>
      <Screen
        name="Home"
        component={HomeMainIndex}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'briefcase' : 'briefcase-outline'}
              color={color}
              size={26}
            />
          ),
        }}
      />
      <Screen
        name="Sales"
        component={HomeMainIndex}
        options={{
          tabBarLabel: 'Sales',
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'cart' : 'cart-outline'}
              color={color}
              size={26}
            />
          ),
        }}
      />

      <Screen
        name="Account"
        component={HomeMainIndex}
        options={{
          tabBarLabel: 'Account',
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'wallet' : 'wallet-outline'}
              color={color}
              size={26}
            />
          ),
        }}
      />
      <Screen
        name="Configuration"
        component={HomeMainIndex}
        options={{
          tabBarLabel: 'Configuration',
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'account-cog' : 'account-cog-outline'}
              color={color}
              size={26}
            />
          ),
        }}
      />
    </Navigator>
  );
};

export default BottomTab;
