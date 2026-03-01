import type { Grievance } from './grievance-storage';

// Placeholder backend API client for grievance submission.
// Replace BASE_URL with your actual server endpoint and uncomment the fetch
// calls below when the backend is ready.
const BASE_URL = 'https://api.example.com/v1/grievances';

export interface SubmitGrievanceResponse {
  success: boolean;
  id?: string;
  message: string;
}

export interface GrievanceStatusResponse {
  id: string;
  status: string;
  updatedAt: string;
}

export const GrievanceApi = {
  /**
   * Submit a grievance to the backend server.
   * Currently a placeholder — grievances are persisted locally via AsyncStorage.
   */
  async submit(_grievance: Grievance): Promise<SubmitGrievanceResponse> {
    // TODO: Uncomment and configure once the backend endpoint is ready.
    // const response = await fetch(`${BASE_URL}/submit`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(_grievance),
    // });
    // if (!response.ok) throw new Error(`Server error: ${response.status}`);
    // return response.json();
    void BASE_URL; // referenced to avoid unused-variable lint warning
    return Promise.resolve({
      success: false,
      message: 'Backend API not yet configured. Grievance saved locally.',
    });
  },

  /**
   * Fetch the current server-side status of a previously submitted grievance.
   */
  async getStatus(_grievanceId: string): Promise<GrievanceStatusResponse> {
    // TODO: Uncomment and configure once the backend endpoint is ready.
    // const response = await fetch(`${BASE_URL}/${_grievanceId}/status`);
    // if (!response.ok) throw new Error(`Server error: ${response.status}`);
    // return response.json();
    return Promise.reject(new Error('Backend API not yet configured.'));
  },
};

export default GrievanceApi;
