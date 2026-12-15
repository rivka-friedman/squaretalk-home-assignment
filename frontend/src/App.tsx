import { useState } from 'react';
import Login from './features/auth/login';
import ContactsList from './features/contacts/ContactsList';
import ContactForm from './features/contacts/contactForm';

function App() {
    const [showContactForm, setShowContactForm] = useState(false);

    const [isAuthenticated, setIsAuthenticated] = useState(
        () => !!localStorage.getItem('token')
    );

    if (!isAuthenticated) {
        return <Login onLogin={() => setIsAuthenticated(true)} />;
    }

    if (showContactForm) {
        return (
            <ContactForm
                onCancel={() => setShowContactForm(false)}
                onCreated={() => setShowContactForm(false)}
            />
        );
    }

    return (
        <ContactsList
            onAddContact={() => setShowContactForm(true)}
        />
    );
}

export default App;