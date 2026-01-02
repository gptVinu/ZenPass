import api from './api';

export const ticketService = {
    verifyTicket: async (ticketCode) => {
        const response = await api.post('/tickets/verify', { ticketCode });
        return response.data;
    }
};
