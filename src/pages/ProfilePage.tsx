import React, { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Stack from 'react-bootstrap/Stack';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useAppState } from '../context/AppStateContext';
import { FitzpatrickType, HormoneProfile, SkinConcern, SkinProfile, SkinType } from '../models/types';

type SkinProfileFormState = {
  skinType: SkinType;
  sensitivityLevel: number;
  fitzpatrick?: FitzpatrickType;
  concerns: SkinConcern[];
  allergies: string;
  avoidList: string;
};

type HormoneProfileFormState = {
  enabled: boolean;
  cycleLengthDays?: number;
  periodLengthDays?: number;
  regularity?: HormoneProfile['regularity'];
  contraceptionType?: string;
  conditions: string;
};

const defaultSkinProfile: SkinProfileFormState = {
  skinType: 'combination',
  sensitivityLevel: 3,
  concerns: ['acne'],
  allergies: '',
  avoidList: '',
};

const defaultHormoneProfile: HormoneProfileFormState = {
  enabled: false,
  conditions: '',
};

export const ProfilePage: React.FC = () => {
  const { user, saveProfile } = useAppState();

  const [skinForm, setSkinForm] = useState<SkinProfileFormState>(() => {
    const existing = user?.skinProfile;
    if (!existing) return defaultSkinProfile;
    return {
      skinType: existing.skinType,
      sensitivityLevel: existing.sensitivityLevel,
      fitzpatrick: existing.fitzpatrick,
      concerns: existing.concerns,
      allergies: existing.allergies.join(', '),
      avoidList: existing.ingredientAvoidList.join(', '),
    };
  });

  const [hormoneForm, setHormoneForm] = useState<HormoneProfileFormState>(() => {
    const existing = user?.hormoneProfile;
    if (!existing) return defaultHormoneProfile;
    return {
      enabled: existing.enabled,
      cycleLengthDays: existing.cycleLengthDays,
      periodLengthDays: existing.periodLengthDays,
      regularity: existing.regularity,
      contraceptionType: existing.contraceptionType,
      conditions: (existing.conditions ?? []).join(', '),
    };
  });

  const toggleConcern = (concern: SkinConcern) => {
    setSkinForm((prev) => {
      const exists = prev.concerns.includes(concern);
      return {
        ...prev,
        concerns: exists
          ? prev.concerns.filter((c) => c !== concern)
          : [...prev.concerns, concern],
      };
    });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const skinProfile: SkinProfile = {
      skinType: skinForm.skinType,
      sensitivityLevel: Math.min(5, Math.max(1, Math.round(skinForm.sensitivityLevel))) as
        | 1
        | 2
        | 3
        | 4
        | 5,
      fitzpatrick: skinForm.fitzpatrick,
      concerns: skinForm.concerns,
      allergies: skinForm.allergies
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      ingredientAvoidList: skinForm.avoidList
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    let hormoneProfile: HormoneProfile | undefined;
    if (hormoneForm.enabled) {
      hormoneProfile = {
        enabled: true,
        cycleLengthDays: hormoneForm.cycleLengthDays,
        periodLengthDays: hormoneForm.periodLengthDays,
        regularity: hormoneForm.regularity,
        contraceptionType: hormoneForm.contraceptionType,
        conditions: hormoneForm.conditions
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
    } else {
      hormoneProfile = { enabled: false };
    }

    saveProfile({
      skinProfile,
      concerns: skinProfile.concerns,
      hormoneProfile,
    });
  };

  return (
    <Stack gap={3}>
      <Card>
        <Card.Body>
          <Card.Title style={{ fontWeight: 600 }}>Your skin profile</Card.Title>
          <Card.Text>
            These details help us personalize ingredient checks, routine suggestions, and hormone‑aware
            insights if you choose to enable them.
          </Card.Text>
        </Card.Body>
      </Card>

      <Form onSubmit={onSubmit}>
        <Card className="mb-3">
          <Card.Body>
            <Card.Title style={{ fontWeight: 600 }}>Skin basics</Card.Title>
            <Row className="mb-3">
              <Col xs={12} md={4}>
                <Form.Group controlId="skinType" className="mb-2">
                  <Form.Label>Skin type</Form.Label>
                  <Form.Select
                    value={skinForm.skinType}
                    onChange={(e) =>
                      setSkinForm({ ...skinForm, skinType: e.target.value as SkinType })
                    }
                  >
                    <option value="oily">Oily</option>
                    <option value="dry">Dry</option>
                    <option value="combination">Combination</option>
                    <option value="normal">Normal</option>
                    <option value="sensitive">Sensitive</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col xs={12} md={4}>
                <Form.Group controlId="sensitivity" className="mb-2">
                  <Form.Label>Sensitivity</Form.Label>
                  <Form.Range
                    min={1}
                    max={5}
                    value={skinForm.sensitivityLevel}
                    onChange={(e) =>
                      setSkinForm({
                        ...skinForm,
                        sensitivityLevel: Number(e.target.value),
                      })
                    }
                  />
                  <div style={{ fontSize: '0.85rem', color: '#666' }}>
                    {skinForm.sensitivityLevel} / 5
                  </div>
                </Form.Group>
              </Col>
              <Col xs={12} md={4}>
                <Form.Group controlId="fitzpatrick" className="mb-2">
                  <Form.Label>Fitzpatrick type (optional)</Form.Label>
                  <Form.Select
                    value={skinForm.fitzpatrick ?? ''}
                    onChange={(e) =>
                      setSkinForm({
                        ...skinForm,
                        fitzpatrick: (e.target.value || undefined) as FitzpatrickType | undefined,
                      })
                    }
                  >
                    <option value="">Prefer not to say</option>
                    <option value="I">I</option>
                    <option value="II">II</option>
                    <option value="III">III</option>
                    <option value="IV">IV</option>
                    <option value="V">V</option>
                    <option value="VI">VI</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Top concerns</Form.Label>
              <div className="d-flex flex-wrap gap-2">
                {(['acne', 'hyperpigmentation', 'redness', 'sensitivity', 'oiliness', 'dryness', 'texture'] as SkinConcern[]).map(
                  (concern) => (
                    <Button
                      key={concern}
                      size="sm"
                      variant={skinForm.concerns.includes(concern) ? 'primary' : 'outline-secondary'}
                      onClick={(e) => {
                        e.preventDefault();
                        toggleConcern(concern);
                      }}
                    >
                      {concern}
                    </Button>
                  )
                )}
              </div>
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Allergies</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g., lanolin, fragrance"
                    value={skinForm.allergies}
                    onChange={(e) => setSkinForm({ ...skinForm, allergies: e.target.value })}
                  />
                  <Form.Text muted>Comma‑separated list.</Form.Text>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Ingredients to avoid</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g., coconut oil, denat. alcohol"
                    value={skinForm.avoidList}
                    onChange={(e) => setSkinForm({ ...skinForm, avoidList: e.target.value })}
                  />
                  <Form.Text muted>We&apos;ll flag these whenever we see them in a product.</Form.Text>
                </Form.Group>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        <Card className="mb-3">
          <Card.Body>
            <Card.Title style={{ fontWeight: 600 }}>Hormone‑aware insights (optional)</Card.Title>
            <Form.Group className="mb-3" controlId="hormoneEnabled">
              <Form.Check
                type="switch"
                label="Enable hormone‑aware insights"
                checked={hormoneForm.enabled}
                onChange={(e) =>
                  setHormoneForm((prev) => ({ ...prev, enabled: e.target.checked }))
                }
              />
              <Form.Text muted>
                If enabled, we use basic cycle information to add context to breakouts and recommend
                when to see a dermatologist. You can turn this off at any time.
              </Form.Text>
            </Form.Group>

            {hormoneForm.enabled && (
              <>
                <Row className="mb-3">
                  <Col md={4}>
                    <Form.Group controlId="cycleLength" className="mb-2">
                      <Form.Label>Average cycle length (days)</Form.Label>
                      <Form.Control
                        type="number"
                        min={15}
                        max={60}
                        value={hormoneForm.cycleLengthDays ?? ''}
                        onChange={(e) =>
                          setHormoneForm({
                            ...hormoneForm,
                            cycleLengthDays: e.target.value
                              ? Number(e.target.value)
                              : undefined,
                          })
                        }
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group controlId="periodLength" className="mb-2">
                      <Form.Label>Average period length (days)</Form.Label>
                      <Form.Control
                        type="number"
                        min={1}
                        max={14}
                        value={hormoneForm.periodLengthDays ?? ''}
                        onChange={(e) =>
                          setHormoneForm({
                            ...hormoneForm,
                            periodLengthDays: e.target.value
                              ? Number(e.target.value)
                              : undefined,
                          })
                        }
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group controlId="regularity" className="mb-2">
                      <Form.Label>Period regularity</Form.Label>
                      <Form.Select
                        value={hormoneForm.regularity ?? ''}
                        onChange={(e) =>
                          setHormoneForm({
                            ...hormoneForm,
                            regularity: (e.target.value ||
                              undefined) as HormoneProfile['regularity'],
                          })
                        }
                      >
                        <option value="">Prefer not to say</option>
                        <option value="regular">Regular</option>
                        <option value="somewhat_irregular">Somewhat irregular</option>
                        <option value="very_irregular">Very irregular</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Contraception (optional)</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="e.g., pill, IUD, none"
                        value={hormoneForm.contraceptionType ?? ''}
                        onChange={(e) =>
                          setHormoneForm({
                            ...hormoneForm,
                            contraceptionType: e.target.value || undefined,
                          })
                        }
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Hormone‑related conditions</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="e.g., PCOS, endometriosis"
                        value={hormoneForm.conditions}
                        onChange={(e) =>
                          setHormoneForm({
                            ...hormoneForm,
                            conditions: e.target.value,
                          })
                        }
                      />
                      <Form.Text muted>Comma‑separated list, if you want to share.</Form.Text>
                    </Form.Group>
                  </Col>
                </Row>
              </>
            )}
          </Card.Body>
        </Card>

        <div className="d-flex justify-content-end mb-5">
          <Button type="submit" variant="primary">
            Save profile
          </Button>
        </div>
      </Form>
    </Stack>
  );
};

