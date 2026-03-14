import React from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Stack from 'react-bootstrap/Stack';
import { useAppState } from '../context/AppStateContext';

export const HomePage: React.FC = () => {
  const { user, skinLogs, setActiveTab } = useAppState();

  const hasProfile = Boolean(user?.skinProfile);
  const hasLogs = skinLogs.length > 0;

  return (
    <Stack gap={3}>
      <Card>
        <Card.Body>
          <Card.Title style={{ fontWeight: 600 }}>
            {hasProfile ? 'Welcome back' : 'Let’s get to know your skin'}
          </Card.Title>
          <Card.Text>
            {hasProfile
              ? 'Track how your skin changes over time and see which products are truly helping.'
              : 'Answer a few quick questions so we can personalize your routine and ingredient checks.'}
          </Card.Text>
          {!hasProfile && (
            <Button variant="primary" onClick={() => setActiveTab('profile')}>
              Start skin profile
            </Button>
          )}
        </Card.Body>
      </Card>

      <Card>
        <Card.Body>
          <Card.Title style={{ fontWeight: 600 }}>Today’s check‑in</Card.Title>
          <Card.Text>
            {hasLogs
              ? 'Log how your skin feels today to keep your trend line up to date.'
              : 'You haven’t logged your skin yet. A few quick check‑ins are enough to start seeing trends.'}
          </Card.Text>
          <Button variant="outline-primary" onClick={() => setActiveTab('analyze')}>
            Log my skin
          </Button>
        </Card.Body>
      </Card>

      <Card>
        <Card.Body>
          <Card.Title style={{ fontWeight: 600 }}>Your routine</Card.Title>
          <Card.Text>
            Build a simple AM/PM routine and we’ll scan for ingredient conflicts and irritation risk.
          </Card.Text>
          <Button variant="outline-secondary" onClick={() => setActiveTab('routine')}>
            View routine
          </Button>
        </Card.Body>
      </Card>

      <Card>
        <Card.Body>
          <Card.Title style={{ fontWeight: 600 }}>Need a dermatologist?</Card.Title>
          <Card.Text>
            When things feel stuck or severe, it’s time to get a dermatologist involved.
          </Card.Text>
          <Button variant="outline-secondary" onClick={() => setActiveTab('explore')}>
            Find a dermatologist
          </Button>
        </Card.Body>
      </Card>
    </Stack>
  );
};

