import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import CustomerStats from './components/pages/CustomerStats/CustomerStats';
import CustomerManagement from './components/pages/CustomerManagement/CustomerManagement';
import { CustomerProvider } from './components/Api/CustomerApi';

function App() {
  return (
    // <CustomerProvider>
      <BrowserRouter>
        <div style={{display:"flex"}}>
          <Sidebar />
          <div className="flex-grow p-4">
            <Routes>
              <Route path="/" element={<CustomerManagement />} />
              <Route path="/stats" element={<CustomerStats />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    // </CustomerProvider>
  );
}

export default App;
