import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { Button, FAB, List, Modal, Portal, TextInput } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  fetchCustomersThunk,
  createCustomerThunk,
  updateCustomerThunk,
  deleteCustomerThunk,
  Customer
} from '@/features/customers/customersSlice';

export default function CustomersScreen() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s) => s.customers);
  const [q, setQ] = useState('');
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<Partial<Customer> | null>(null);

  useEffect(() => {
    dispatch(fetchCustomersThunk({ page: 1, limit: 20, q: '' }));
  }, [dispatch]);

  const openCreate = () => {
    setEditing({ name: '' });
    setVisible(true);
  };
  const openEdit = (c: Customer) => {
    setEditing(c);
    setVisible(true);
  };
  const closeModal = () => {
    setVisible(false);
    setEditing(null);
  };

  const save = async () => {
    if (!editing?.name) return;
    if (editing.id) await dispatch(updateCustomerThunk({ id: editing.id, data: editing as Customer }));
    else await dispatch(createCustomerThunk(editing as Customer));
    closeModal();
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 12, flexDirection: 'row', gap: 8 }}>
        <TextInput style={{ flex: 1 }} placeholder="Search" value={q} onChangeText={setQ} />
        <Button mode="contained" onPress={() => dispatch(fetchCustomersThunk({ page: 1, limit: 20, q }))}>
          Search
        </Button>
      </View>
      <FlatList
        refreshing={loading}
        onRefresh={() => dispatch(fetchCustomersThunk({ page: 1, limit: 20, q }))}
        data={items}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <List.Item
            title={item.name}
            description={item.company_name || item.email || ''}
            right={() => (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Button onPress={() => openEdit(item)}>Edit</Button>
                <Button textColor="#d11" onPress={() => dispatch(deleteCustomerThunk(item.id))}>
                  Delete
                </Button>
              </View>
            )}
          />
        )}
      />

      <FAB icon="plus" style={{ position: 'absolute', right: 16, bottom: 16 }} onPress={openCreate} />

      <Portal>
        <Modal visible={visible} onDismiss={closeModal} contentContainerStyle={{ backgroundColor: 'white', margin: 16, padding: 16, borderRadius: 12 }}>
          <TextInput
            label="Name"
            value={editing?.name || ''}
            onChangeText={(t) => setEditing((prev) => ({ ...(prev || {}), name: t }))}
          />
          <TextInput
            label="Company"
            value={editing?.company_name || ''}
            onChangeText={(t) => setEditing((prev) => ({ ...(prev || {}), company_name: t }))}
          />
          <TextInput
            label="Email"
            value={editing?.email || ''}
            onChangeText={(t) => setEditing((prev) => ({ ...(prev || {}), email: t }))}
          />
          <TextInput
            label="Phone"
            value={editing?.phone || ''}
            onChangeText={(t) => setEditing((prev) => ({ ...(prev || {}), phone: t }))}
          />
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
            <Button onPress={closeModal}>Cancel</Button>
            <Button mode="contained" onPress={save}>
              Save
            </Button>
          </View>
        </Modal>
      </Portal>
    </View>
  );
}
