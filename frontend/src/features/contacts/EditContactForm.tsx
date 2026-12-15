
import { useEffect, useState, type FormEvent } from 'react';
import { apiRequest } from '../../api';

interface Contact {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    company: string | null;
}

interface EditContactFormProps {
    contactId: number;
    onCancel: () => void;
    onUpdated: () => void;
}

export default function EditContactForm({
    contactId,
    onCancel,
    onUpdated,
}: EditContactFormProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [company, setCompany] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        async function loadContact() {
            try {
                const contact = await apiRequest<Contact>(
                    `/contacts/${contactId}`
                );

                setName(contact.name);
                setEmail(contact.email);
                setPhone(contact.phone || '');
                setCompany(contact.company || '');
            } catch (error) {
                setSubmitError(
                    error instanceof Error
                        ? error.message
                        : 'Failed to load contact'
                );
            } finally {
                setLoading(false);
            }
        }

        loadContact();
    }, [contactId]);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmitError(null);
        setIsSubmitting(true);

        try {
            await apiRequest(`/contacts/${contactId}`, {
                method: 'PUT',
                body: JSON.stringify({
                    name,
                    email,
                    phone: phone || null,
                    company: company || null,
                }),
            });

            onUpdated();
        } catch (error) {
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : 'Failed to update contact'
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    if (loading) return <p>Loading contact...</p>;

    return (
        <div>
            <button onClick={onCancel}>Cancel</button>

            <h1>Edit Contact</h1>

            <form onSubmit={handleSubmit}>
                {submitError && <p role="alert">{submitError}</p>}

                <div>
                    <label htmlFor="name">Name</label>
                    <input
                        id="name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="phone">Phone</label>
                    <input
                        id="phone"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="company">Company</label>
                    <input
                        id="company"
                        value={company}
                        onChange={(event) => setCompany(event.target.value)}
                    />
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
            </form>
        </div>
    );
}
