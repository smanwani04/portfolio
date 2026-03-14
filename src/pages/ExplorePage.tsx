import React, { useMemo, useState } from 'react';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Stack from 'react-bootstrap/Stack';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import { useAppState } from '../context/AppStateContext';

export const ExplorePage: React.FC = () => {
  const { dermatologists } = useAppState();
  const [locationQuery, setLocationQuery] = useState('');
  const [telehealthOnly, setTelehealthOnly] = useState(false);
  const [specialtyFilter, setSpecialtyFilter] = useState('');

  const filteredDerms = useMemo(
    () =>
      dermatologists.filter((d) => {
        const matchLocation =
          !locationQuery ||
          d.location.toLowerCase().includes(locationQuery.toLowerCase());
        const matchTelehealth = !telehealthOnly || d.telehealthAvailable;
        const matchSpecialty =
          !specialtyFilter ||
          d.specialties.some((s) =>
            s.toLowerCase().includes(specialtyFilter.toLowerCase())
          );
        return matchLocation && matchTelehealth && matchSpecialty;
      }),
    [dermatologists, locationQuery, telehealthOnly, specialtyFilter]
  );

  return (
    <Stack gap={3}>
      <Card>
        <Card.Body>
          <Card.Title style={{ fontWeight: 600 }}>Find a dermatologist</Card.Title>
          <Card.Text>
            Search by location, telehealth, and specialty to find dermatologists who may be a good
            fit for your acne and skin concerns.
          </Card.Text>
        </Card.Body>
      </Card>

      <Card>
        <Card.Body>
          <Form className="mb-2">
            <Form.Group className="mb-2" controlId="location">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                placeholder="City, state, or region"
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-2" controlId="specialty">
              <Form.Label>Specialty</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g., acne, hormonal acne, skin of color"
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="telehealth" className="mb-2">
              <Form.Check
                type="switch"
                label="Telehealth only"
                checked={telehealthOnly}
                onChange={(e) => setTelehealthOnly(e.target.checked)}
              />
            </Form.Group>
          </Form>
          <div style={{ fontSize: '0.85rem', color: '#666' }}>
            This list is illustrative. For now, tap through to visit the dermatologist&apos;s site or
            call their office to confirm details.
          </div>
        </Card.Body>
      </Card>

      <Stack gap={2}>
        {filteredDerms.map((d) => (
          <Card key={d.id}>
            <Card.Body>
              <Card.Title style={{ fontWeight: 600 }}>{d.name}</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">{d.location}</Card.Subtitle>
              <div className="mb-2">
                {d.telehealthAvailable && (
                  <Badge bg="info" className="me-2">
                    Telehealth
                  </Badge>
                )}
                {d.specialties.map((s) => (
                  <Badge key={s} bg="secondary" className="me-1">
                    {s}
                  </Badge>
                ))}
              </div>
              <div className="mb-2" style={{ fontSize: '0.9rem' }}>
                {d.pricingRange && <span>Pricing: {d.pricingRange} · </span>}
                {d.insuranceAccepted.length > 0 && (
                  <span>Insurance: {d.insuranceAccepted.join(', ')}</span>
                )}
              </div>
              <div className="d-flex gap-2">
                {d.bookingLink && (
                  <Button
                    variant="primary"
                    size="sm"
                    href={d.bookingLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit site / book
                  </Button>
                )}
                {d.contactPhone && (
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    href={`tel:${d.contactPhone}`}
                  >
                    Call office
                  </Button>
                )}
              </div>
            </Card.Body>
          </Card>
        ))}
        {filteredDerms.length === 0 && (
          <Card>
            <Card.Body>
              <Card.Text className="text-muted">No dermatologists match these filters yet.</Card.Text>
            </Card.Body>
          </Card>
        )}
      </Stack>
    </Stack>
  );
};

