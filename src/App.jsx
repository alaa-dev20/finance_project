import './App.css'
import { Dashboard } from '@mui/icons-material';
import Dashboard from './pages/Dashboard';
import Sidebar from './Components/Sidebar';
import Transactions from './pages/Transactions';
import Navbar from './Components/Navbar'
import { Route } from 'react-router-dom';
function App() {
  return (
    <div className='app'>
      <Sidebar />
      <div className='main_content'>
        <Navbar />

        
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/ Transactions' element={<Transactions />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
