import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { theme } from '../theme';

export default function UserCard({ item, onPress }) {
  return (
    <Pressable onPress={onPress} style={s.card}>
      <View>
        <Text style={s.name}>{item.fullName}</Text>
        <Text style={s.meta}>
          {item.accountNumber} • {item.role}
        </Text>
        <Text style={s.email}>{item.emailAddress}</Text>
      </View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  card: {
    backgroundColor: theme.card,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: theme.text,
  },
  meta: {
    marginTop: 5,
    color: theme.primary,
  },
  email: {
    marginTop: 5,
    color: theme.muted,
  },
});
