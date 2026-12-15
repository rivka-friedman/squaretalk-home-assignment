
import { useState } from 'react';
import Login from './features/auth/Login';
import ContactsList from './features/contacts/ContactsList';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(
        () => !!localStorage.getItem('token')
    );

    if (!isAuthenticated) {
        return <Login onLogin={() => setIsAuthenticated(true)} />;
    }

    return <ContactsList />;}

export default App;
