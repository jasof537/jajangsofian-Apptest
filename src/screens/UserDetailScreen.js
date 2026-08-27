import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useSelector } from 'react-redux';
import { api } from '../api/client';
import { theme } from '../theme';

export default function UserDetailScreen({ navigation, route }) {
  const token = useSelector((s) => s.auth.token);
  const existing = route.params?.user;
  const add = route.params?.mode === 'add';

  const [form, setForm] = useState(
    existing || {
      userId: '',
      fullName: '',
      accountNumber: '',
      emailAddress: '',
      registrationNumber: '',
      role: 'USER',
    }
  );

  const set = (key, value) =>
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));

  const save = async () => {
    try {
      if (add) {
        await api.createUser(form, token);
      } else {
        await api.updateUser(form.userId, form, token);
      }
      navigation.goBack();
    } catch (e) {
      Alert.alert('Save failed', e.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={s.page}>
      <Text style={s.title}>{add ? 'Add User' : 'Edit User'}</Text>

      {Object.keys(form).map((key) => (
        <View key={key}>
          <Text style={s.label}>{key}</Text>
          <TextInput
            value={String(form[key] ?? '')}
            onChangeText={(value) => set(key, value)}
            editable={key !== 'userId' || add}
            style={s.input}
          />
        </View>
      ))}

      <Pressable style={s.button} onPress={save}>
        <Text style={s.bt}>Save</Text>
      </Pressable>

      {!add && (
        <Pressable onPress={() => route.params.onDelete?.()}>
          <Text style={s.delete}>Delete user</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: {
    padding: 20,
    backgroundColor: theme.bg,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 18,
    color: theme.text,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.muted,
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: '#fff',
    padding: 13,
    borderRadius: 10,
    marginBottom: 12,
  },
  button: {
    backgroundColor: theme.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  bt: {
    color: '#fff',
    fontWeight: '700',
  },
  delete: {
    textAlign: 'center',
    color: theme.danger,
    fontWeight: '700',
    padding: 18,
  },
});
