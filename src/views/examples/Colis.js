import React, { useState, useEffect } from 'react';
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

const AjouterColis = () => {
  const [description, setDescription] = useState('');
  const [poids, setPoids] = useState('');
  const [client, setClient] = useState('');
  const [clients, setClients] = useState([]); // Liste des clients pour le dropdown
  const [successMessage, setSuccessMessage] = useState(false);

  // Statut par défaut : "En cours"
  const statut = 'En attente';

  // Charger les clients depuis le backend
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await axios.get('http://localhost:2000/clients'); // Remplacez par votre endpoint
        setClients(response.data);
      } catch (error) {
        console.error('Erreur lors du chargement des clients :', error);
      }
    };
    fetchClients();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:2000/colis', {
        description,
        poids: parseFloat(poids),
        statut, // Statut est défini automatiquement à "En cours"
        client: { id: client }, // Envoyer l'ID du client sélectionné
      });
      console.log('Colis ajouté avec succès :', response.data);
      setDescription('');
      setPoids('');
      setClient('');
      setSuccessMessage(true);

      // Cacher le message après 2 secondes
      setTimeout(() => {
        setSuccessMessage(false);
      }, 2000);
    } catch (error) {
      console.error("Erreur lors de l'ajout du colis :", error);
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
                    <h3 className="mb-0">Ajouter un Colis</h3>
                  </Col>
                </Row>
              </CardHeader>
              <CardBody>
                {successMessage && (
                  <Alert color="success" className="text-center">
                    Colis ajouté avec succès !
                  </Alert>
                )}
                <Form onSubmit={handleSubmit}>
                  <h6 className="heading-small text-muted mb-4">
                    Informations du Colis
                  </h6>
                  <div className="pl-lg-4">
                    <Row>
                      <Col lg="6">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-description"
                          >
                            Description
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-description"
                            placeholder="Description du colis"
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                          />
                        </FormGroup>
                      </Col>
                      <Col lg="6">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-poids"
                          >
                            Poids (en kg)
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-poids"
                            placeholder="Poids du colis"
                            type="number"
                            step="0.01"
                            value={poids}
                            onChange={(e) => setPoids(e.target.value)}
                          />
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col lg="12">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-client"
                          >
                            Client
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-client"
                            type="select"
                            value={client}
                            onChange={(e) => setClient(e.target.value)}
                          >
                            <option value="">Sélectionnez un client</option>
                            {clients.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.nom} {c.prenom}
                              </option>
                            ))}
                          </Input>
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

export default AjouterColis;
