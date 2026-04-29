import { postTestimonial, updateTestimonial, deleteTestimonial } from '../requests/testimonialRequest.js';
import { check } from 'k6';
import { TEST_CONFIGS } from '../config/constants.js';
import { loginRequest } from '../requests/authRequest.js';
import { PAYLOADS } from '../data/payloads.js'; 

export default function () {
    // Login to get the token
    const loginResponse = loginRequest(PAYLOADS.login);
    const token = loginResponse.json('data.token');
     
    // Test data
    const newTestimonial = {
        title: 'Great Service',
        content: 'This is a great service!',
        rating: 5
    };

    const updatedTestimonial = {
        title: 'Updated Title',
        content: 'Updated testimonial message.',
        rating: 4
    };

    // Post a testimonial
    const postResponse = postTestimonial(newTestimonial, token);
    console.log(`Post status: ${postResponse.status}`);
    console.log(`Post body: ${postResponse.body}`);
    check(postResponse, {
        'Post testimonial - success': (r) => r.status === 200 || r.status === 201,
    });

    const testimonialId = postResponse.json('data.Id');
    console.log(`Testimonial ID: ${testimonialId}`);

    // Update the testimonial
    const updateResponse = updateTestimonial(testimonialId, updatedTestimonial, token);
    console.log(`Update status: ${updateResponse.status}`);
    check(updateResponse, {
        'Update testimonial - status 200': (r) => r.status === 200,
    });

    // Delete the testimonial
    const deleteResponse = deleteTestimonial(testimonialId, token);
    console.log(`Delete ID used: ${testimonialId}`);
    console.log(`Delete status: ${deleteResponse.status}`);
    console.log(`Delete body: ${deleteResponse.body}`);
    check(deleteResponse, {
        'Delete testimonial - success': (r) => r.status === 200 || r.status === 204,
    });
}