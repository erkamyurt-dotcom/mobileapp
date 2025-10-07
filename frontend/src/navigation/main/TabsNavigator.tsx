import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '@/screens/dashboard/DashboardScreen';
import CustomersScreen from '@/screens/customers/CustomersScreen';
import ProductsScreen from '@/screens/products/ProductsScreen';
import QuotationsScreen from '@/screens/quotations/QuotationsScreen';
import OrdersScreen from '@/screens/orders/OrdersScreen';
import { Ionicons } from '@expo/vector-icons';

export type TabsParamList = {
  Dashboard: undefined;
  Customers: undefined;
  Products: undefined;
  Quotations: undefined;
  Orders: undefined;
};

const Tab = createBottomTabNavigator<TabsParamList>();

export default function TabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
            Dashboard: 'grid-outline',
            Customers: 'people-outline',
            Products: 'cube-outline',
            Quotations: 'document-text-outline',
            Orders: 'cart-outline'
          };
          const name = iconMap[route.name] || 'ellipse-outline';
          return <Ionicons name={name} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Customers" component={CustomersScreen} />
      <Tab.Screen name="Products" component={ProductsScreen} />
      <Tab.Screen name="Quotations" component={QuotationsScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
    </Tab.Navigator>
  );
}
