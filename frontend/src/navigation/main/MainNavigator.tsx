import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabsNavigator from './TabsNavigator';
import UsersScreen from '@/screens/users/UsersScreen';

export type DrawerParamList = {
  HomeTabs: undefined;
  Users: undefined;
};

const Drawer = createDrawerNavigator<DrawerParamList>();

export default function MainNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="HomeTabs" component={TabsNavigator} options={{ title: 'ERP' }} />
      <Drawer.Screen name="Users" component={UsersScreen} options={{ title: 'Users' }} />
    </Drawer.Navigator>
  );
}
