import axios from 'axios';
import { load } from '@cashfreepayments/cashfree-js';
import { API } from './api';

export const startCashfreePayment = async (bookingId, token) => {
    const authHeader = { headers: { Authorization: `Bearer ${token}` } };
    const orderResponse = await axios.post(
        `${API}/api/payment/create-order`,
        { bookingId },
        authHeader,
    );

    const paymentSessionId = orderResponse.data?.paymentSessionId;
    if (!paymentSessionId) {
        throw new Error('Payment session could not be created');
    }

    const cashfree = await load({
        mode: import.meta.env.VITE_CASHFREE_ENVIRONMENT === 'production'
            ? 'production'
            : 'sandbox',
    });

    return cashfree.checkout({
        paymentSessionId,
        redirectTarget: '_self',
    });
};