import React, { useMemo, useState } from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Stack from 'react-bootstrap/Stack';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Badge from 'react-bootstrap/Badge';
import { useAppState } from '../context/AppStateContext';
import { SkinLogMetrics } from '../models/types';
import { getRoutineTrendInsight, getProductEffectInsights } from '../utils/analysisUtils';

const defaultMetrics: SkinLogMetrics = {
  oiliness: 3,
  breakouts: 3,
  redness: 3,
  dryness: 3,
  sensitivity: 3,
};

export const AnalyzePage: React.FC = () => {
  const { skinLogs, routine, products, addSkinLog } = useAppState();
  const [metrics, setMetrics] = useState<SkinLogMetrics>(defaultMetrics);
  const [notes, setNotes] = useState('');

  const trendInsight = useMemo(() => getRoutineTrendInsight(skinLogs), [skinLogs]);
  const productInsights = useMemo(
    () => getProductEffectInsights(routine, products, skinLogs),
    [routine, products, skinLogs]
  );

  const onSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    addSkinLog(metrics, notes || undefined, undefined);
    setNotes('');
  };

  return (
    <Stack gap={3}>
      <Card>
        <Card.Body>
          <Card.Title style={{ fontWeight: 600 }}>Log today’s skin</Card.Title>
          <Card.Text>
            Move the sliders to match how your skin looks and feels today. Over time, we use these
            logs to estimate whether your routine is helping.
          </Card.Text>
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit(e);
            }}
          >
            {(['oiliness', 'breakouts', 'redness', 'dryness', 'sensitivity'] as const).map((key) => (
              <Form.Group key={key} className="mb-3">
                <Form.Label style={{ textTransform: 'capitalize' }}>{key}</Form.Label>
                <Form.Range
                  min={1}
                  max={5}
                  value={metrics[key]}
                  onChange={(e) =>
                    setMetrics({ ...metrics, [key]: Number(e.target.value) as SkinLogMetrics[typeof key] })
                  }
                />
                <div style={{ fontSize: '0.85rem', color: '#666' }}>
                  {metrics[key]} / 5
                </div>
              </Form.Group>
            ))}

            <Form.Group className="mb-3">
              <Form.Label>Notes (sleep, stress, period, new products…)</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Anything that might be affecting your skin today."
              />
            </Form.Group>

            <div className="d-flex justify-content-end">
              <Button type="button" variant="primary" onClick={() => onSubmit()}>
                Save check‑in
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>

      <Row>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title style={{ fontWeight: 600 }}>Overall trend</Card.Title>
              <Card.Text>{trendInsight.explanation}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mt-3 mt-md-0">
          <Card>
            <Card.Body>
              <Card.Title style={{ fontWeight: 600 }}>Product verdicts</Card.Title>
              {productInsights.length === 0 ? (
                <Card.Text className="text-muted">
                  Once you&apos;ve logged your skin a few times with a stable routine, we&apos;ll start
                  giving per‑product estimates here.
                </Card.Text>
              ) : (
                <Stack gap={2}>
                  {productInsights.map((insight) => (
                    <div key={insight.product.id}>
                      <div className="d-flex align-items-center mb-1">
                        <span style={{ fontWeight: 500, marginRight: 8 }}>
                          {insight.product.name}
                        </span>
                        <Badge
                          bg={
                            insight.verdict === 'likely_helping'
                              ? 'success'
                              : insight.verdict === 'possibly_worsening'
                              ? 'danger'
                              : 'secondary'
                          }
                        >
                          {insight.verdict.replace(/_/g, ' ')}
                        </Badge>
                      </div>
                      <div style={{ fontSize: '0.9rem' }}>{insight.explanation}</div>
                    </div>
                  ))}
                </Stack>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Stack>
  );
};

