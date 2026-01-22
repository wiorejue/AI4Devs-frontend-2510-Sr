import axios from 'axios';
import { InterviewFlowResponse, Candidate, UpdateStageResponse } from '../types';

const API_BASE_URL = 'http://localhost:3010';

export const getInterviewFlow = async (id: string | number): Promise<InterviewFlowResponse> => {
    try {
        const response = await axios.get(`${API_BASE_URL}/positions/${id}/interviewFlow`);
        return response.data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || 'Error fetching interview flow');
    }
};

export const getCandidates = async (id: string | number): Promise<Candidate[]> => {
    try {
        const response = await axios.get(`${API_BASE_URL}/positions/${id}/candidates`);
        return response.data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || 'Error fetching candidates');
    }
};

export const updateCandidateStage = async (applicationId: string | number, newStepId: string | number): Promise<UpdateStageResponse> => {
    try {
        const response = await axios.put(`${API_BASE_URL}/candidates/${applicationId}/stage`, {
            applicationId: String(applicationId),
            currentInterviewStep: String(newStepId)
        });
        return response.data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || 'Error updating candidate stage');
    }
};
