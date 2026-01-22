import React from 'react';
import { Col } from 'react-bootstrap';
import { Candidate, InterviewStep } from '../../../../types';
import CandidateCard from '../CandidateCard/CandidateCard';

interface KanbanColumnProps {
    step: InterviewStep;
    candidates: Candidate[];
    onDragOver: (e: React.DragEvent) => void;
    onDrop: (e: React.DragEvent, stepId: number) => void;
    onDragStart: (e: React.DragEvent, candidate: Candidate) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ step, candidates, onDragOver, onDrop, onDragStart }) => {
    return (
        <Col className="kanban-column mb-4" style={{ minWidth: '300px', maxWidth: '400px' }}>
            <div className="bg-light rounded-3 p-3 h-100 border">
                <div className="d-flex justify-content-between align-items-center mb-3 px-1">
                    <h5 className="mb-0 text-uppercase small fw-bold text-secondary">{step.name}</h5>
                    <span className="badge bg-white text-dark border rounded-pill">{candidates.length}</span>
                </div>
                <div
                    className="kanban-drop-zone h-100"
                    onDragOver={onDragOver}
                    onDrop={(e) => onDrop(e, step.id)}
                    style={{ minHeight: '500px' }}
                >
                    {candidates.map((candidate, index) => (
                        <CandidateCard
                            key={index}
                            candidate={candidate}
                            onDragStart={onDragStart}
                        />
                    ))}
                    {candidates.length === 0 && (
                        <div className="text-center py-4 text-muted small opacity-50 border-1 border-dashed rounded mt-2">
                            Arrastra aquí
                        </div>
                    )}
                </div>
            </div>
        </Col>
    );
};

export default KanbanColumn;
