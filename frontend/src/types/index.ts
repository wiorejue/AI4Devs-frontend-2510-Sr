export interface InterviewStep {
    id: number;
    interviewFlowId: number;
    interviewTypeId: number;
    name: string;
    orderIndex: number;
}

export interface InterviewFlow {
    id: number;
    description: string;
    interviewSteps: InterviewStep[];
}

export interface InterviewFlowResponse {
    positionName: string;
    interviewFlow: InterviewFlow;
}

export interface Candidate {
    id?: number;
    fullName: string;
    currentInterviewStep: string | number;
    averageScore: number;
}

export interface UpdateStageRequest {
    applicationId: string | number;
    currentInterviewStep: string | number;
}

export interface UpdateStageResponse {
    message: string;
    data: any;
}
