import React, { useMemo, useState } from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Badge from 'react-bootstrap/Badge';
import Stack from 'react-bootstrap/Stack';
import { useAppState } from '../context/AppStateContext';
import { RoutineItem, Product, RoutineTimeOfDay, RoutineStepType } from '../models/types';
import { getIngredientFlagsForProduct, getRoutineInteractionWarnings } from '../utils/ingredientUtils';

type NewProductFormState = {
  name: string;
  brand: string;
  category: RoutineStepType;
  ingredientListRaw: string;
  timeOfDay: RoutineTimeOfDay;
  stepType: RoutineStepType;
  isSponsored: boolean;
};

const defaultNewProduct: NewProductFormState = {
  name: '',
  brand: '',
  category: 'treatment',
  ingredientListRaw: '',
  timeOfDay: 'pm',
  stepType: 'treatment',
  isSponsored: false,
};

function groupRoutine(
  routine: RoutineItem[],
  products: Product[]
): Record<RoutineTimeOfDay, { stepType: RoutineStepType; items: (RoutineItem & { product: Product })[] }[]> {
  const byProductId = new Map(products.map((p) => [p.id, p]));
  const grouped: Record<RoutineTimeOfDay, { stepType: RoutineStepType; items: (RoutineItem & { product: Product })[] }[]> =
    { am: [], pm: [] };

  const stepTypes: RoutineStepType[] = ['cleanser', 'treatment', 'moisturizer', 'spf', 'other'];

  (['am', 'pm'] as RoutineTimeOfDay[]).forEach((time) => {
    stepTypes.forEach((stepType) => {
      const items = routine
        .filter((r) => r.timeOfDay === time && r.stepType === stepType)
        .map((r) => {
          const product = byProductId.get(r.productId);
          return product ? { ...r, product } : null;
        })
        .filter((x): x is RoutineItem & { product: Product } => Boolean(x))
        .sort((a, b) => a.order - b.order);
      if (items.length > 0) {
        grouped[time].push({ stepType, items });
      }
    });
  });

  return grouped;
}

export const RoutinePage: React.FC = () => {
  const { user, products, routine, addProductToLibrary, addProductToRoutine, removeRoutineItem } = useAppState();
  const [newProduct, setNewProduct] = useState<NewProductFormState>(defaultNewProduct);
  const [validationError, setValidationError] = useState<string | null>(null);

  const grouped = useMemo(() => groupRoutine(routine, products), [routine, products]);
  const interactionWarnings = useMemo(
    () => getRoutineInteractionWarnings(routine, products),
    [routine, products]
  );

  const userAllergiesOrAvoid = user?.skinProfile
    ? [...user.skinProfile.allergies, ...user.skinProfile.ingredientAvoidList]
    : [];

  const handleAddProduct = (e?: React.FormEvent) => {
    e?.preventDefault();
    setValidationError(null);
    if (!newProduct.name.trim() || !newProduct.ingredientListRaw.trim()) {
      setValidationError('Please enter a product name and paste the ingredient list.');
      return;
    }
    const product = addProductToLibrary({
      name: newProduct.name.trim(),
      brand: newProduct.brand.trim() || undefined,
      category: newProduct.category,
      ingredientListRaw: newProduct.ingredientListRaw,
      isSponsored: newProduct.isSponsored,
    });
    addProductToRoutine({
      productId: product.id,
      timeOfDay: newProduct.timeOfDay,
      stepType: newProduct.stepType,
    });
    setNewProduct(defaultNewProduct);
  };

  return (
    <Stack gap={3}>
      <Card>
        <Card.Body>
          <Card.Title style={{ fontWeight: 600 }}>Your routine</Card.Title>
          <Card.Text>
            Add products to your AM/PM routine and we’ll scan for ingredient issues and interaction risks.
          </Card.Text>
        </Card.Body>
      </Card>

      <Card>
        <Card.Body>
          <Card.Title style={{ fontWeight: 600 }}>Add a product & check ingredients</Card.Title>
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              handleAddProduct(e);
            }}
          >
            <Row className="mb-3">
              <Col xs={12} md={6}>
                <Form.Group controlId="prodName" className="mb-2">
                  <Form.Label>Product name</Form.Label>
                  <Form.Control
                    type="text"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    placeholder="e.g., Gentle Foaming Cleanser"
                  />
                </Form.Group>
              </Col>
              <Col xs={12} md={6}>
                <Form.Group controlId="prodBrand" className="mb-2">
                  <Form.Label>Brand (optional)</Form.Label>
                  <Form.Control
                    type="text"
                    value={newProduct.brand}
                    onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
                    placeholder="Brand name"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col xs={6} md={3}>
                <Form.Group controlId="prodCategory" className="mb-2">
                  <Form.Label>Category</Form.Label>
                  <Form.Select
                    value={newProduct.category}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, category: e.target.value as RoutineStepType })
                    }
                  >
                    <option value="cleanser">Cleanser</option>
                    <option value="treatment">Treatment</option>
                    <option value="moisturizer">Moisturizer</option>
                    <option value="spf">SPF</option>
                    <option value="other">Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col xs={6} md={3}>
                <Form.Group controlId="timeOfDay" className="mb-2">
                  <Form.Label>Time of day</Form.Label>
                  <Form.Select
                    value={newProduct.timeOfDay}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, timeOfDay: e.target.value as RoutineTimeOfDay })
                    }
                  >
                    <option value="am">AM</option>
                    <option value="pm">PM</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col xs={6} md={3}>
                <Form.Group controlId="stepType" className="mb-2">
                  <Form.Label>Routine step</Form.Label>
                  <Form.Select
                    value={newProduct.stepType}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, stepType: e.target.value as RoutineStepType })
                    }
                  >
                    <option value="cleanser">Cleanser</option>
                    <option value="treatment">Treatment</option>
                    <option value="moisturizer">Moisturizer</option>
                    <option value="spf">SPF</option>
                    <option value="other">Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col xs={6} md={3}>
                <Form.Group controlId="isSponsored" className="mb-2">
                  <Form.Label>Brand placement</Form.Label>
                  <Form.Check
                    type="switch"
                    id="sponsored-toggle"
                    label="Sponsored (meets criteria)"
                    checked={newProduct.isSponsored}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, isSponsored: e.target.checked })
                    }
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group controlId="ingredients" className="mb-3">
              <Form.Label>Ingredient list</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={newProduct.ingredientListRaw}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, ingredientListRaw: e.target.value })
                }
                placeholder="Paste the full INCI list here, separated by commas."
              />
              <Form.Text muted>
                We’ll parse this list to flag comedogenic ingredients, fragrance, drying alcohols, and
                other potential issues.
              </Form.Text>
            </Form.Group>

            {validationError && (
              <div className="text-danger small mb-2" role="alert">
                {validationError}
              </div>
            )}
            <div className="d-flex justify-content-end">
              <Button type="button" variant="primary" onClick={() => handleAddProduct()}>
                Add to routine & check
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>

      {interactionWarnings.length > 0 && (
        <Card bg="warning-subtle" border="warning">
          <Card.Body>
            <Card.Title style={{ fontWeight: 600 }}>Routine interaction warnings</Card.Title>
            <Stack gap={2}>
              {interactionWarnings.map((w) => (
                <div key={w.id}>
                  <div>
                    <Badge bg={w.severity === 'high' ? 'danger' : 'warning'} className="me-2">
                      {w.severity === 'high' ? 'High' : 'Caution'}
                    </Badge>
                    {w.message}
                  </div>
                  <div style={{ fontSize: '0.9rem' }}>{w.rationale}</div>
                </div>
              ))}
            </Stack>
          </Card.Body>
        </Card>
      )}

      <Row>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title style={{ fontWeight: 600 }}>AM routine</Card.Title>
              {grouped.am.length === 0 ? (
                <Card.Text className="text-muted">No AM products yet.</Card.Text>
              ) : (
                grouped.am.map((group) => (
                  <div key={group.stepType} className="mb-3">
                    <h6 style={{ textTransform: 'capitalize' }}>{group.stepType}</h6>
                    <Stack gap={2}>
                      {group.items.map((item) => {
                        const flags = getIngredientFlagsForProduct(
                          item.product,
                          userAllergiesOrAvoid
                        );
                        return (
                          <Card key={item.id} className="border-light">
                            <Card.Body className="d-flex justify-content-between align-items-start">
                              <div>
                                <div style={{ fontWeight: 500 }}>
                                  {item.product.name}{' '}
                                  {item.product.brand && (
                                    <span style={{ color: '#666' }}>· {item.product.brand}</span>
                                  )}
                                </div>
                                {item.product.isSponsored && (
                                  <Badge bg="info" className="me-2 mt-1">
                                    Sponsored · Meets criteria
                                  </Badge>
                                )}
                                {flags.length > 0 && (
                                  <div style={{ fontSize: '0.85rem', marginTop: 4 }}>
                                    {flags.slice(0, 2).map((f, idx) => (
                                      <Badge
                                        key={idx}
                                        bg={f.severity === 'high' ? 'danger' : 'warning'}
                                        className="me-1"
                                      >
                                        {f.type}
                                      </Badge>
                                    ))}
                                    {flags.length > 2 && (
                                      <span style={{ color: '#666' }}>
                                        +{flags.length - 2} more
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                              <Button
                                size="sm"
                                variant="outline-secondary"
                                onClick={() => removeRoutineItem(item.id)}
                              >
                                Remove
                              </Button>
                            </Card.Body>
                          </Card>
                        );
                      })}
                    </Stack>
                  </div>
                ))
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} className="mt-3 mt-md-0">
          <Card>
            <Card.Body>
              <Card.Title style={{ fontWeight: 600 }}>PM routine</Card.Title>
              {grouped.pm.length === 0 ? (
                <Card.Text className="text-muted">No PM products yet.</Card.Text>
              ) : (
                grouped.pm.map((group) => (
                  <div key={group.stepType} className="mb-3">
                    <h6 style={{ textTransform: 'capitalize' }}>{group.stepType}</h6>
                    <Stack gap={2}>
                      {group.items.map((item) => {
                        const flags = getIngredientFlagsForProduct(
                          item.product,
                          userAllergiesOrAvoid
                        );
                        return (
                          <Card key={item.id} className="border-light">
                            <Card.Body className="d-flex justify-content-between align-items-start">
                              <div>
                                <div style={{ fontWeight: 500 }}>
                                  {item.product.name}{' '}
                                  {item.product.brand && (
                                    <span style={{ color: '#666' }}>· {item.product.brand}</span>
                                  )}
                                </div>
                                {item.product.isSponsored && (
                                  <Badge bg="info" className="me-2 mt-1">
                                    Sponsored · Meets criteria
                                  </Badge>
                                )}
                                {flags.length > 0 && (
                                  <div style={{ fontSize: '0.85rem', marginTop: 4 }}>
                                    {flags.slice(0, 2).map((f, idx) => (
                                      <Badge
                                        key={idx}
                                        bg={f.severity === 'high' ? 'danger' : 'warning'}
                                        className="me-1"
                                      >
                                        {f.type}
                                      </Badge>
                                    ))}
                                    {flags.length > 2 && (
                                      <span style={{ color: '#666' }}>
                                        +{flags.length - 2} more
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                              <Button
                                size="sm"
                                variant="outline-secondary"
                                onClick={() => removeRoutineItem(item.id)}
                              >
                                Remove
                              </Button>
                            </Card.Body>
                          </Card>
                        );
                      })}
                    </Stack>
                  </div>
                ))
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Stack>
  );
};

