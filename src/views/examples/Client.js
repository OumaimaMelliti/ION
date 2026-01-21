import React, { useState } from 'react';
import axios from 'axios';
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  FormGroup,
  Form,
  Input,
  Container,
  Row,
  Col,
  Alert,
} from 'reactstrap';
import UserHeader from 'components/Headers/UserHeader.js';

const AjouterClient = () => {
  const [nom, setNom] = useState('');
  const [adresse, setAdresse] = useState('');
  const [telephone, setTelephone] = useState('');
  const [successMessage, setSuccessMessage] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:2000/clients', {
        nom,
        adresse,
        telephone,
      });
      console.log('Client ajouté avec succès :', response.data);
      setNom('');
      setAdresse('');
      setTelephone('');
      setSuccessMessage(true);

      // Cacher le message après 2 secondes
      setTimeout(() => {
        setSuccessMessage(false);
      }, 2000);
    } catch (error) {
      console.error('Erreur lors de l\'ajout du client :', error);
    }
  };

  return (
    <>
      <UserHeader />
      {/* Page content */}
      <Container className="mt--7" fluid>
        <Row className="justify-content-center">
          <Col xl="8">
            <Card className="bg-secondary shadow">
              <CardHeader className="bg-white border-0">
                <Row className="align-items-center">
                  <Col xs="8">
                    <h3 className="mb-0">Ajouter un Client</h3>
                  </Col>
                </Row>
              </CardHeader>
              <CardBody>
                {successMessage && (
                  <Alert color="success" className="text-center">
                    Client ajouté avec succès !
                  </Alert>
                )}
                <Form onSubmit={handleSubmit}>
                  <h6 className="heading-small text-muted mb-4">
                    Informations du Client
                  </h6>
                  <div className="pl-lg-4">
                    <Row>
                      <Col lg="6">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-nom"
                          >
                            Nom
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-nom"
                            placeholder="Nom du client"
                            type="text"
                            value={nom}
                            onChange={(e) => setNom(e.target.value)}
                          />
                        </FormGroup>
                      </Col>
                      <Col lg="6">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-adresse"
                          >
                            Adresse
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-adresse"
                            placeholder="Adresse du client"
                            type="text"
                            value={adresse}
                            onChange={(e) => setAdresse(e.target.value)}
                          />
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col lg="6">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-telephone"
                          >
                            Téléphone
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-telephone"
                            placeholder="Numéro de téléphone"
                            type="text"
                            value={telephone}
                            onChange={(e) => setTelephone(e.target.value)}
                          />
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col className="text-center">
                        <Button color="primary" type="submit">
                          Ajouter
                        </Button>
                      </Col>
                    </Row>
                  </div>
                </Form>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default AjouterClient;
