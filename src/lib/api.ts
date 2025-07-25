// A utility for making fetch requests to the backend API.
// It can be updated to include authentication tokens or other headers.

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1';

async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  };

  // The credentials option is important for sending cookies with requests.
  defaultOptions.credentials = 'include';

  try {
    const response = await fetch(url, defaultOptions);
    if (!response.ok) {
      // Try to parse the error response from the backend
      const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
      console.error('API Error:', errorData);
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Fetch API error:', error);
    throw error;
  }
}

export default apiFetch;
