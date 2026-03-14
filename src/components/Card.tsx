import Card from 'react-bootstrap/Card';

function CardExample() {
  return (
    <Card border="light" style={{ width: '600px', padding: '32px' }}>
      <Card.Body>
        <Card.Title style = {{fontWeight: 'bold', fontSize: '2rem'}}>Example Domain</Card.Title>
        <Card.Text style={{color: 'black', fontSize: '1rem'}}>
        This domain is for use in illustrative examples in documents. You may use this domain in literature without prior coordination or asking for permission.
        </Card.Text>
        <Card.Link style={{color: '#38488f', textDecoration: 'none'}} href="https://www.iana.org/domains/example">More information...</Card.Link>
      </Card.Body>
    </Card>
  );
}

export default CardExample;  