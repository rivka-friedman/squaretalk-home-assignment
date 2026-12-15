
import { useEffect, useState, type FormEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchContacts } from './contactsSlice';
import ContactDetails from './ContactDetails';

interface ContactsListProps {
    onAddContact: () => void;
}

export default function ContactsList({ onAddContact }: ContactsListProps) {
    const dispatch = useAppDispatch();

    const {
        items,
        loading,
        error,
        currentPage,
        lastPage,
        total,
    } = useAppSelector((state) => state.contacts);

    const [search, setSearch] = useState('');
    const [company, setCompany] = useState('');
    const [appliedSearch, setAppliedSearch] = useState('');
    const [appliedCompany, setAppliedCompany] = useState('');
    const [page, setPage] = useState(1);

    useEffect(() => {
        dispatch(fetchContacts({
            page,
            search: appliedSearch,
            company: appliedCompany,
        }));
    }, [dispatch, page, appliedSearch, appliedCompany]);

    function handleSearch(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setPage(1);
        setAppliedSearch(search);
        setAppliedCompany(company);
    }

    const [selectedContactId, setSelectedContactId] = useState<number | null>(null);

    if (selectedContactId !== null) {
        return (
            <ContactDetails
                contactId={selectedContactId}
                onBack={() => {
                    setSelectedContactId(null);
                    dispatch(fetchContacts({
                        page,
                        search: appliedSearch,
                        company: appliedCompany,
                    }));
                }}
            />
        );
    }

    return (
        <div>
            <h1>Contacts</h1>

            <button onClick={onAddContact}>Add Contact</button>

            <form onSubmit={handleSearch}>
                <div>
                    <label htmlFor="search">Search</label>
                    <input
                        id="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Name, email or company"
                    />
                </div>

                <div>
                    <label htmlFor="company">Filter by company</label>
                    <input
                        id="company"
                        value={company}
                        onChange={(event) => setCompany(event.target.value)}
                        placeholder="Exact company name"
                    />
                </div>

                <button type="submit">Search</button>
            </form>

            <p>Total contacts: {total}</p>

            {loading && <p>Loading contacts...</p>}

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {!loading && !error && (
                <>
                    {items.length === 0 ? (
                        <p>No contacts found.</p>
                    ) : (
                        <ul>
                            {items.map((contact) => (
                                <li key={contact.id}>
                                    <button onClick={() => setSelectedContactId(contact.id)}>
                                        {contact.name}
                                    </button>
                                    {' - '}
                                    {contact.email}
                                    {' - '}
                                    {contact.company || 'No company'}
                                </li>
                            ))}
                        </ul>
                    )}

                    <div>
                        <button
                            onClick={() => setPage(page - 1)}
                            disabled={currentPage <= 1 || loading}
                        >
                            Previous
                        </button>

                        <span>
                            {' '}Page {currentPage} of {lastPage}{' '}
                        </span>

                        <button
                            onClick={() => setPage(page + 1)}
                            disabled={currentPage >= lastPage || loading}
                        >
                            Next
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
