import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStart, removeLocal } from '../store/userSlice';
import { fetchUsersThunk } from '../store/thunks';
import { logout } from '../store/authSlice';
import { api } from '../api/client';
import UserCard from '../components/UserCard';
import { storage } from '../storage/storage';
import { theme } from '../theme';

export default function UserListScreen({ navigation }) {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.users);
  const token = useSelector((s) => s.auth.token);
  const [search, setSearch] = useState('');

  const load = useCallback(async () => {
    dispatch(fetchStart());
    dispatch(
      fetchUsersThunk({
        params: { page: 1, limit: 50, search },
        token,
      })
    );
  }, [dispatch, search, token]);

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    storage.set('cached-users', items);
  }, [items]);

  const del = async (id) => {
    Alert.alert('Delete user', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await api.deleteUser(id, token);
            dispatch(removeLocal(id));
          } catch (e) {
            Alert.alert('Error', e.message);
          }
        },
      },
    ]);
  };

  return (
    <View style={s.page}>
      <View style={s.row}>
        <Text style={s.title}>Users</Text>
        <Pressable
          onPress={() => navigation.navigate('UserDetail', { mode: 'add' })}
        >
          <Text style={s.add}>+ Add</Text>
        </Pressable>
      </View>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search name, account, email"
        style={s.search}
      />

      {error && <Text style={s.error}>{error}</Text>}

      <FlatList
        data={items}
        keyExtractor={(x) => x.userId}
        refreshing={loading}
        onRefresh={load}
        renderItem={({ item }) => (
          <UserCard
            item={item}
            onPress={() =>
              navigation.navigate('UserDetail', {
                mode: 'edit',
                user: item,
                onDelete: () => del(item.userId),
              })
            }
          />
        )}
        ListEmptyComponent={
          !loading ? <Text style={s.empty}>No users found.</Text> : null
        }
      />

      <Pressable
        onPress={() => {
          dispatch(logout());
          navigation.replace('Login');
        }}
      >
        <Text style={s.logout}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  page: {
    flex: 1,
    padding: 16,
    backgroundColor: theme.bg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: theme.text,
  },
  add: {
    color: theme.primary,
    fontWeight: '700',
  },
  search: {
    backgroundColor: '#fff',
    padding: 13,
    borderRadius: 12,
    marginBottom: 12,
  },
  error: {
    color: theme.danger,
    marginBottom: 8,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: theme.muted,
  },
  logout: {
    textAlign: 'center',
    padding: 16,
    color: theme.danger,
    fontWeight: '700',
  },
});
