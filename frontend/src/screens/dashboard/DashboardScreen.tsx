import React from 'react';
import { View } from 'react-native';
import { Text, Card } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { logoutThunk } from '@/features/auth/authSlice';

export default function DashboardScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  return (
    <View style={{ flex: 1, padding: 12, gap: 12 }}>
      <Card>
        <Card.Title title={`Welcome, ${user?.name || ''}`} subtitle={`Role: ${user?.role || ''}`} />
      </Card>
      <Card onPress={() => dispatch(logoutThunk())}>
        <Card.Title title="Logout" subtitle="Tap to logout" />
      </Card>
      <Text style={{ marginTop: 8, opacity: 0.6 }}>
        This dashboard will show KPIs like total customers, open quotations, orders, etc.
      </Text>
    </View>
  );
}
