
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiRequest } from '../../api';

export interface Contact {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    company: string | null;
}

interface ContactsResponse {
    data: Contact[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

interface ContactsParams {
    page?: number;
    search?: string;
    company?: string;
}

interface ContactsState {
    items: Contact[];
    currentPage: number;
    lastPage: number;
    total: number;
    loading: boolean;
    error: string | null;
}

const initialState: ContactsState = {
    items: [],
    currentPage: 1,
    lastPage: 1,
    total: 0,
    loading: false,
    error: null,
};

export const fetchContacts = createAsyncThunk(
    'contacts/fetchContacts',
    async (params: ContactsParams = {}) => {
        const query = new URLSearchParams();

        if (params.page) query.set('page', String(params.page));
        if (params.search) query.set('search', params.search);
        if (params.company) query.set('company', params.company);

        return await apiRequest<ContactsResponse>(
            `/contacts?${query.toString()}`
        );
    }
);

const contactsSlice = createSlice({
    name: 'contacts',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchContacts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchContacts.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload.data;
                state.currentPage = action.payload.current_page;
                state.lastPage = action.payload.last_page;
                state.total = action.payload.total;
            })
            .addCase(fetchContacts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to load contacts';
            });
    },
});

export default contactsSlice.reducer;
