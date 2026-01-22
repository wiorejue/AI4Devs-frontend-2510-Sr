import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Spinner, Alert, Button } from 'react-bootstrap';
import { ArrowLeft } from 'react-bootstrap-icons';
import { getInterviewFlow, getCandidates } from '../../services/positionService';
import { InterviewStep, Candidate } from '../../types';
import KanbanBoard from './components/KanbanBoard/KanbanBoard';

const PositionDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [positionName, setPositionName] = useState<string>('');
    const [steps, setSteps] = useState<InterviewStep[]>([]);
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = useCallback(async () => {
        if (!id) return;
        try {
            setLoading(true);
            const flowResponse = await getInterviewFlow(id);
            const candidatesResponse = await getCandidates(id);

            setPositionName(flowResponse.positionName);
            setSteps(flowResponse.interviewFlow.interviewSteps);
            setCandidates(candidatesResponse);
            setError(null);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <Spinner animation="border" variant="primary" />
            </div>
        );
    }

    return (
        <Container fluid className="py-4 px-5 bg-white min-vh-100">
            <div className="d-flex align-items-center mb-5 border-bottom pb-4">
                <Button
                    variant="outline-secondary"
                    className="me-4 rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: '45px', height: '45px' }}
                    onClick={() => navigate('/positions')}
                >
                    <ArrowLeft size={20} />
                </Button>
                <div>
                    <h1 className="h3 mb-1 fw-bold text-dark">{positionName || 'Cargando posición...'}</h1>
                    <p className="text-muted mb-0">Gestión de candidatos y flujo de entrevistas</p>
                </div>
            </div>

            {error && <Alert variant="danger" className="mb-4 shadow-sm">{error}</Alert>}

            <KanbanBoard
                steps={steps}
                candidates={candidates}
                onRefresh={fetchData}
            />
        </Container>
    );
};

export default PositionDetail;
