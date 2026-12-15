import { useEffect, useState } from 'react';
import { apiRequest } from '../../api';

interface Interaction {
    id: number;
    type: string;
    timestamp: string;
    note: string | null;
}

interface Contact {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    company: string | null;
    interactions: Interaction[];
}

interface ContactDetailsProps {
    contactId: number;
    onBack: () => void;
}

export default function ContactDetails({
    contactId,
    onBack,
}: ContactDetailsProps) {
    const [contact, setContact] = useState<Contact | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadContact() {
            try {
                const data = await apiRequest<Contact>(
                    `/contacts/${contactId}`
                );

                setContact(data);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : 'Failed to load contact'
                );
            } finally {
                setLoading(false);
            }
        }

        loadContact();
    }, [contactId]);

    if (loading) return <p>Loading contact...</p>;

    if (error) return <p>Error: {error}</p>;

    if (!contact) return <p>Contact not found.</p>;

    return (
        <div>
            <button onClick={onBack}>Back</button>

            <h1>{contact.name}</h1>

            <p>Email: {contact.email}</p>
            <p>Phone: {contact.phone || 'N/A'}</p>
            <p>Company: {contact.company || 'N/A'}</p>

            <h2>Recent Interactions</h2>

            {contact.interactions.length === 0 ? (
                <p>No interactions found.</p>
            ) : (
                <ul>
                    {contact.interactions.map((interaction) => (
                        <li key={interaction.id}>
                            <strong>{interaction.type}</strong>
                            {' - '}
                            {new Date(interaction.timestamp).toLocaleString()}
                            {interaction.note && (
                                <p>{interaction.note}</p>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}