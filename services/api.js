
import { Platform } from 'react-native';

const BASE_URL =
  Platform.OS === 'ios'
    ? 'http://127.0.0.1:5001/api'
    : '192.168.4.107:5001/api';

export async function apiRequest(
  endpoint,
  method = 'GET',
  body = null,
  token = null
) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}
