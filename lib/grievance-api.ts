import type { GrievanceRecord } from './grievance-storage';

// Placeholder backend API client.
// Set EXPO_PUBLIC_API_URL in your environment before enabling remote submission.
// When BASE_URL is undefined no network requests will be made (submit is a no-op stub).
const BASE_URL: string | undefined =
  (process.env as Record<string, string | undefined>)['EXPO_PUBLIC_API_URL'];

export interface ApiResponse {
  success: boolean;
  message: string;
  remoteId?: string;
}

export const GrievanceApi = {
  /**
   * Submit a grievance to the remote server.
   * This is a placeholder that always resolves successfully.
   * Replace the body with a real fetch/axios call once the endpoint is available.
   */
  async submit(record: GrievanceRecord): Promise<ApiResponse> {
    // TODO: Replace with real implementation once the server endpoint is ready.
    // Example real implementation:
    // const response = await fetch(`${BASE_URL}/grievances`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(record),
    // });
    // if (!response.ok) throw new Error('Submission failed');
    // return response.json();

    console.log('[GrievanceApi] submit (placeholder):', BASE_URL, record.id);
    return {
      success: true,
      message: 'Saved locally. Remote submission will be available in a future update.',
    };
  },
};

export default GrievanceApi;
