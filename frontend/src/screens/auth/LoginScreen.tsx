import React, { useState } from 'react';
import { View } from 'react-native';
import { Button, TextInput, Text, useTheme } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginThunk } from '@/features/auth/authSlice';

export default function LoginScreen() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((s) => s.auth);
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('Admin123!');

  const handleLogin = () => {
    dispatch(loginThunk({ email, password }));
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 16, gap: 12 }}>
      <Text variant="headlineMedium" style={{ textAlign: 'center', marginBottom: 12 }}>
        Mobile ERP Login
      </Text>
      <TextInput
        label="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        label="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      {error ? (
        <Text style={{ color: theme.colors.error, textAlign: 'center' }}>{error}</Text>
      ) : null}
      <Button mode="contained" onPress={handleLogin} loading={loading} disabled={loading}>
        Login
      </Button>
    </View>
  );
}
