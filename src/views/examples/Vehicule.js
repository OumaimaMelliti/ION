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

const AjouterVehicule = () => {
  const [marque, setMarque] = useState('');
  const [modele, setModele] = useState('');
  const [immatriculation, setImmatriculation] = useState('');
  const [capacite, setCapacite] = useState('');
  const [successMessage, setSuccessMessage] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:2000/vehicules', {
        marque,
        modele,
        immatriculation,
        capacite: parseFloat(capacite),
      });
      console.log('Véhicule ajouté avec succès :', response.data);
      setMarque('');
      setModele('');
      setImmatriculation('');
      setCapacite('');
      setSuccessMessage(true);

      // Cacher le message après 2 secondes
      setTimeout(() => {
        setSuccessMessage(false);
      }, 2000);
    } catch (error) {
      console.error("Erreur lors de l'ajout du véhicule :", error);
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
                    <h3 className="mb-0">Ajouter un Véhicule</h3>
                  </Col>
                </Row>
              </CardHeader>
              <CardBody>
                {successMessage && (
                  <Alert color="success" className="text-center">
                    Véhicule ajouté avec succès !
                  </Alert>
                )}
                <Form onSubmit={handleSubmit}>
                  <h6 className="heading-small text-muted mb-4">
                    Informations du Véhicule
                  </h6>
                  <div className="pl-lg-4">
                    <Row>
                      <Col lg="6">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-marque"
                          >
                            Marque
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-marque"
                            placeholder="Marque du véhicule"
                            type="text"
                            value={marque}
                            onChange={(e) => setMarque(e.target.value)}
                          />
                        </FormGroup>
                      </Col>
                      <Col lg="6">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-modele"
                          >
                            Modèle
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-modele"
                            placeholder="Modèle du véhicule"
                            type="text"
                            value={modele}
                            onChange={(e) => setModele(e.target.value)}
                          />
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col lg="6">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-immatriculation"
                          >
                            Immatriculation
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-immatriculation"
                            placeholder="Immatriculation"
                            type="text"
                            value={immatriculation}
                            onChange={(e) => setImmatriculation(e.target.value)}
                          />
                        </FormGroup>
                      </Col>
                      <Col lg="6">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-capacite"
                          >
                            Capacité (en kg)
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-capacite"
                            placeholder="Capacité en kg"
                            type="number"
                            step="0.01"
                            value={capacite}
                            onChange={(e) => setCapacite(e.target.value)}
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

export default AjouterVehicule;
