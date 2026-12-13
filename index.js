/**
* api-toolkit
* Simple helpers for working with APIs
*/

export async function request(url, options = {}) {
const response = await fetch(url, options);
if (!response.ok) {
throw new Error(`Request failed: ${response.status}`);
}
return response.json();
}

export function validateResponse(data, schema) {
// Basic validation placeholder
return true;
}
