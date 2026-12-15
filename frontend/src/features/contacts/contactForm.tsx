import { useState, type FormEvent } from 'react';
import { apiRequest } from '../../api';

interface ContactFormProps {
    onCancel: () => void;
    onCreated: () => void;
}

export default function ContactForm({
    onCancel,
    onCreated,
}: ContactFormProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [company, setCompany] = useState('');
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmitError(null);
        setIsSubmitting(true);

        try {
            await apiRequest('/contacts', {
                method: 'POST',
                body: JSON.stringify({
                    name,
                    email,
                    phone: phone || null,
                    company: company || null,
                }),
            });

            onCreated();
        } catch (error) {
            setSubmitError(
                error instanceof Error ? error.message : 'Failed to create contact'
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div>
            <button onClick={onCancel}>Cancel</button>

            <h1>Add Contact</h1>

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
                    {isSubmitting ? 'Adding contact...' : 'Add Contact'}
                </button>
            </form>
        </div>
    );
}