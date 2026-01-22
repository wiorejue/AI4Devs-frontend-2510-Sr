import React from 'react';
import { Card } from 'react-bootstrap';
import { StarFill } from 'react-bootstrap-icons';
import { Candidate } from '../../../../types';

interface CandidateCardProps {
    candidate: Candidate;
    onDragStart: (e: React.DragEvent, candidate: Candidate) => void;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, onDragStart }) => {
    return (
        <Card
            className="mb-3 shadow-sm border-0 candidate-card"
            draggable
            onDragStart={(e) => onDragStart(e, candidate)}
            style={{ cursor: 'grab' }}
        >
            <Card.Body className="p-3">
                <Card.Title className="h6 mb-2 text-primary">{candidate.fullName}</Card.Title>
                <div className="d-flex align-items-center text-muted">
                    <StarFill className="text-warning me-1" size={14} />
                    <small>{candidate.averageScore.toFixed(1)} / 5.0</small>
                </div>
            </Card.Body>
        </Card>
    );
};

export default CandidateCard;
