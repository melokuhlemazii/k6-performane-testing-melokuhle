import {TEST_CONFIGS} from '../config/constants.js';
import {PAYLOADS} from '../data/payloads.js';
import {loginRequest} from '../requests/authRequest.js';
import {validateLoginResponse} from '../checks/authChecks.js';
import {sleep} from 'k6';

export const options = {
    vus: TEST_CONFIGS.vus,
    duration: TEST_CONFIGS.duration
};
export default function loginTest() {
    const repsponse = loginRequest(PAYLOADS.login);
    console.log(`Response status: ${repsponse.status}`);
    console.log(`Response body: ${repsponse.body}`);
    validateLoginResponse(repsponse);
    //sleep(TEST_CONFIGS.sleepTime);
}