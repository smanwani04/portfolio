import React from 'react';
import logo from './logo.svg';
import './App.css';
import { Accordion } from 'react-bootstrap-accordion'
import Link from "@material-ui/core/Link";
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {
  return (
    <div className="App">
      <div className="my-accordion-wrapper" id = "thisone">
        <Accordion title="Example Domain">
      
        This domain is for use in illustrative examples in documents. You may use this domain in literature without prior coordination or asking for permission.
        <br></br>
        <Link
                href="https://www.iana.org/help/example-domains"
                onClick={() => {
                    alert("Redirecting to iana.org");
                }}
            >
                More information...
        </Link>
        </Accordion>
      </div>
    </div>
  );
}

export default App;
