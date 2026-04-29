import http from 'k6/http';
import {URLS} from '../config/urls.js';

export function loginRequest(payload){
    const url = URLS.login;
    const BODY = JSON.stringify(payload);

    return http.post(url, BODY);
}


