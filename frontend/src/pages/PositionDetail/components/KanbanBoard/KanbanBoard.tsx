import React, { useState } from 'react';
import { Row, Spinner, Alert } from 'react-bootstrap';
import { Candidate, InterviewStep } from '../../../../types';
import KanbanColumn from '../KanbanColumn/KanbanColumn';
import { updateCandidateStage } from '../../../../services/positionService';

interface KanbanBoardProps {
    steps: InterviewStep[];
    candidates: Candidate[];
    onRefresh: () => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ steps, candidates, onRefresh }) => {
    const [draggedCandidate, setDraggedCandidate] = useState<Candidate | null>(null);
    const [updating, setUpdating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleDragStart = (e: React.DragEvent, candidate: Candidate) => {
        setDraggedCandidate(candidate);
        e.dataTransfer.setData('candidateName', candidate.fullName);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = async (e: React.DragEvent, stepId: number) => {
        e.preventDefault();
        if (!draggedCandidate) return;

        // Check if actually moving to a different step
        // (This logic might need refinement based on how step names vs IDs are handled)
        const targetStep = steps.find(s => s.id === stepId);
        if (targetStep && draggedCandidate.currentInterviewStep === targetStep.name) {
            setDraggedCandidate(null);
            return;
        }

        try {
            setUpdating(true);
            setError(null);

            // Assume applicationId is needed. Mock data doesn't have it, but the API expects it.
            // Using a mock ID for now if not present
            const appId = (draggedCandidate as any).applicationId || 1;

            await updateCandidateStage(appId, stepId);
            onRefresh(); // Refresh candidates from server
        } catch (err: any) {
            setError(err.message);
        } finally {
            setUpdating(false);
            setDraggedCandidate(null);
        }
    };

    return (
        <div className="kanban-board-container position-relative">
            {updating && (
                <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-white bg-opacity-50" style={{ zIndex: 10 }}>
                    <Spinner animation="border" variant="primary" />
                </div>
            )}

            {error && <Alert variant="danger" onClose={() => setError(null)} dismissible>{error}</Alert>}

            <Row className="flex-nowrap overflow-auto py-2" style={{ minHeight: '600px' }}>
                {steps
                    .sort((a, b) => a.orderIndex - b.orderIndex)
                    .map(step => (
                        <KanbanColumn
                            key={step.id}
                            step={step}
                            candidates={candidates.filter(c => c.currentInterviewStep === step.name)}
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                            onDragStart={handleDragStart}
                        />
                    ))}
            </Row>
        </div>
    );
};

export default KanbanBoard;
