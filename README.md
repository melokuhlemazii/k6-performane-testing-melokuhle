# K6 Performance Testing Assessment

This project is a hands-on learning repository for API performance testing using [k6](https://k6.io/). It demonstrates how to structure, write, and execute automated performance tests for authentication, profile, and testimonial endpoints of a sample API.

## Project Structure

```
checks/           # Custom check functions for validating responses
  authChecks.js
config/           # Configuration files (constants, URLs, headers)
  constants.js
  urls.js
data/             # Test data payloads
  payloads.js
requests/         # HTTP request logic for each API endpoint
  authRequest.js
  profileRequest.js
  testimonialRequest.js
tests/            # Main test scripts for k6
  loginTest.js
  profileTest.js
  testimonialTest.js
```

## How It Works
- **Authentication:** Logs in and retrieves a bearer token for authenticated requests.
- **Profile:** Fetches user profile data using the token.
- **Testimonial:** Creates, updates, and deletes testimonials, validating each step.
- **Checks:** Custom checks ensure API responses are as expected.

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (for editing and managing files)
- [k6](https://k6.io/docs/getting-started/installation/) (for running tests)

### Installation
1. Clone this repository:
   ```sh
   git clone <your-repo-url>
   cd K6_Performance_Testing_Assessment
   ```
2. Install k6 (if not already installed):
   - [k6 installation guide](https://k6.io/docs/getting-started/installation/)

### Running Tests

Run any test script using k6:

```sh
k6 run tests/loginTest.js
k6 run tests/profileTest.js
k6 run tests/testimonialTest.js
```

## File Overview

- **checks/authChecks.js**: Functions for validating login responses.
- **config/constants.js**: Test configuration (VUs, duration, headers).
- **config/urls.js**: API endpoint URLs.
- **data/payloads.js**: Test data (e.g., login credentials).
- **requests/authRequest.js**: Handles login requests.
- **requests/profileRequest.js**: Handles profile fetch requests.
- **requests/testimonialRequest.js**: Handles testimonial CRUD operations.
- **tests/loginTest.js**: Login test scenario.
- **tests/profileTest.js**: Profile fetch test scenario.
- **tests/testimonialTest.js**: Testimonial create/update/delete scenario.

## Customization
- Update `data/payloads.js` with your own test data.
- Adjust `config/constants.js` for different test durations or VU counts.
- Add more checks in `checks/` as needed.

## Learning Goals
- Understand k6 scripting and modular test design.
- Practice API test automation for real-world endpoints.
- Learn to validate, chain, and clean up test data.

## References
- [k6 Documentation](https://k6.io/docs/)
- [k6 JavaScript API](https://k6.io/docs/javascript-api/)

---

**Yeeeeessss!**
