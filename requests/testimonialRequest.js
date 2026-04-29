import http from 'k6/http';
import { check } from 'k6';
import { URLS } from '../config/urls.js';
import { HEADERS } from '../config/constants.js';
import { TEST_CONFIGS } from '../config/constants.js';
import { loginRequest } from '../requests/authRequest.js';
import { PAYLOADS } from '../data/payloads.js';

export const options = {
    vus: TEST_CONFIGS.vus,
    duration: TEST_CONFIGS.duration,
};

const BASE_URL = URLS.testimonial;
//Function to login and get token
export function loginAndGetToken() {
    const response = loginRequest(PAYLOADS.login);
    return response.json('data.token');
}

// Function to post a testimonial
export function postTestimonial(payload, token) {
    const response = http.post(`${BASE_URL}/testimonials`, JSON.stringify(payload), {
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    });
    return response;
}

// Function to update a testimonial
export function updateTestimonial(id, payload, token) {
    const response = http.put(`${BASE_URL}/testimonials/${id}`, JSON.stringify(payload), {
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    });
    return response;
}

// Function to delete a testimonial
export function deleteTestimonial(id, token) {
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
    const response = http.request('DELETE', `${BASE_URL}/testimonials/${id}`, null, { headers });
    return response;
}