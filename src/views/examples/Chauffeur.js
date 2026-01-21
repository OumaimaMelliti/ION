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

const AjouterChauffeur = () => {
  const [nom, setNom] = useState('');
  const [permis, setPermis] = useState('');
  const [successMessage, setSuccessMessage] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:2000/chauffeurs', {
        nom,
        permis,
      });
      console.log('Chauffeur ajouté avec succès :', response.data);
      setNom('');
      setPermis('');
      setSuccessMessage(true);

      // Cacher le message après 2 secondes
      setTimeout(() => {
        setSuccessMessage(false);
      }, 2000);
    } catch (error) {
      console.error('Erreur lors de l\'ajout du chauffeur :', error);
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
                    <h3 className="mb-0">Ajouter un Chauffeur</h3>
                  </Col>
                </Row>
              </CardHeader>
              <CardBody>
                {successMessage && (
                  <Alert color="success" className="text-center">
                    Chauffeur ajouté avec succès !
                  </Alert>
                )}
                <Form onSubmit={handleSubmit}>
                  <h6 className="heading-small text-muted mb-4">
                    Informations du Chauffeur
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
                            placeholder="Nom du chauffeur"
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
                            htmlFor="input-permis"
                          >
                            Numéro de permis
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-permis"
                            placeholder="Numéro de permis"
                            type="text"
                            value={permis}
                            onChange={(e) => setPermis(e.target.value)}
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

export default AjouterChauffeur;
