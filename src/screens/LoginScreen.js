import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';

import { useDispatch } from 'react-redux';

import { api } from '../api/client';
import { setAuth } from '../store/authSlice';
import { theme } from '../theme';

export default function LoginScreen({ navigation }) {
  const [accountId, setAccountId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const submit = async () => {
    try {
      setLoading(true);

      const data = await api.login(accountId, password);

      dispatch(setAuth(data));

      navigation.replace('Users');
    } catch (e) {
        console.log(e);
      Alert.alert('Login failed', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={s.page}>
      <Text style={s.title}>User Management</Text>

      <Text style={s.subtitle}>
        Secure account access
      </Text>

      <TextInput
        style={s.input}
        value={accountId}
        onChangeText={setAccountId}
        placeholder="Account ID"
        autoCapitalize="characters"
      />

      <TextInput
        style={s.input}
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry
      />

      <Pressable
        style={s.button}
        onPress={submit}
        disabled={loading}
      >
        <Text style={s.bt}>
          {loading ? 'Signing in…' : 'Sign in'}
        </Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  page: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: theme.bg,
  },

  title: {
    fontSize: 32,
    fontWeight: '800',
    color: theme.text,
  },

  subtitle: {
    color: theme.muted,
    marginBottom: 30,
    marginTop: 6,
  },

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },

  button: {
    backgroundColor: theme.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },

  bt: {
    color: '#fff',
    fontWeight: '700',
  },
});