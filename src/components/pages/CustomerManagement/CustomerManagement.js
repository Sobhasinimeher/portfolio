import React, { useEffect, useState } from 'react';
import { Button, Table, Modal, Form, Input, message, Popconfirm } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import 'antd/dist/reset.css';
import { fetchCustomers, addCustomer, deleteCustomer } from '../../Api/CustomerApi';

const CustomerManagement = () => {
  const [customers, setCustomers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const data = await fetchCustomers();
      setCustomers(data);
    } catch (error) {
      console.error('Failed to fetch customers:', error);
      message.error('Failed to load customers');
    }
  };

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      await addCustomer(values);
      message.success('Customer added successfully!');
      setIsModalOpen(false);
      form.resetFields();
      loadCustomers();
    } catch (error) {
      console.error('Add customer failed:', error);
      message.error('Failed to add customer');
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleDelete = async (id) => {
    try {
      await deleteCustomer(id);
      message.success('Customer deleted successfully!');
      loadCustomers();
    } catch (error) {
      console.error('Delete customer failed:', error);
      message.error('Failed to delete customer');
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Popconfirm
          title="Are you sure to delete this customer?"
          onConfirm={() => handleDelete(record.id)}
          okText="Yes"
          cancelText="No"
        >
          <Button danger type="link" icon={<DeleteOutlined />} />
        </Popconfirm>
      ),
    },
  ];

  return (
    <div className="customer-management">
      <h2>Customer Management</h2>
      <Button type="primary" onClick={showModal}>
        Add Customer
      </Button>

      <Table
        className="customer-table"
        columns={columns}
        dataSource={customers}
        rowKey="id"
        pagination={false}
        style={{ marginTop: 20 }}
      />

      <Modal
        title="Add Customer"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="Add"
        cancelText="Cancel"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: 'Please enter customer name' }]}
          >
            <Input placeholder="Enter name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please enter email' },
              { type: 'email', message: 'Enter a valid email' },
            ]}
          >
            <Input placeholder="Enter email" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CustomerManagement;
