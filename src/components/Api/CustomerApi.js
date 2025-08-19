// import { createContext, useEffect, useState } from 'react';
// import axios from 'axios';

// export const CustomerContext = createContext();

// export const CustomerProvider = ({ children }) => {
//   const [customers, setCustomers] = useState([]);

//   const fetchCustomers = async () => {
//     const res = await axios.get("http://127.0.0.1:8000/customers");
//     setCustomers(res.data);
//   };

//   const addCustomer = async (customer) => {
//     await axios.post("http://127.0.0.1:8000/customers", customer);
//     fetchCustomers();
//   };

//   const deleteCustomer = async (id) => {
//     await axios.delete(`http://127.0.0.1:8000/customers/${id}`);
//     fetchCustomers();
//   };

//   useEffect(() => {
//     fetchCustomers();
//   }, []);

//   return (
//     <CustomerContext.Provider value={{ customers, addCustomer, deleteCustomer }}>
//       {children}
//     </CustomerContext.Provider>
//   );
// };








import axios from 'axios';

const API_BASE = 'http://localhost:8000/customes/'                                                                                              
// GET all customers
export const fetchCustomers = async () => {
  const res = await axios.get(API_BASE);
  return res.data;
};

// ADD customer
export const addCustomer = async (customerData) => {
  const res = await axios.post(API_BASE, customerData);
  return res.data;
};

// DELETE customer
export const deleteCustomer = async (id) => {
  await axios.delete(`http://localhost:8000/customers/${id}/`);
};

