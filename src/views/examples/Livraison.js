import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardHeader,
  CardBody,
  FormGroup,
  Form,
  Input,
  Button,
  Alert,
} from "reactstrap";
import Header from 'components/Headers/UserHeader.js';

const AjouterLivraison = () => {
  const [colisId, setColisId] = useState("");
  const [vehiculeId, setVehiculeId] = useState("");
  const [chauffeurId, setChauffeurId] = useState("");
  const [dateLivraison, setDateLivraison] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [colisList, setColisList] = useState([]);
  const [vehicules, setVehicules] = useState([]);
  const [chauffeurs, setChauffeurs] = useState([]);

  useEffect(() => {
    // Charger les données des colis, véhicules, et chauffeurs
    fetchColis();
    fetchVehicules();
    fetchChauffeurs();
  }, []);

  const fetchColis = async () => {
    // Remplacez par l'URL de votre API pour récupérer la liste des colis
    const response = await fetch("http://localhost:2000/colis/en-attente");
    const data = await response.json();
    setColisList(data);
  };

  const fetchVehicules = async () => {
    // Remplacez par l'URL de votre API pour récupérer la liste des véhicules
    const response = await fetch("http://localhost:2000/vehicules");
    const data = await response.json();
    setVehicules(data);
  };

  const fetchChauffeurs = async () => {
    // Remplacez par l'URL de votre API pour récupérer la liste des chauffeurs
    const response = await fetch("http://localhost:2000/chauffeurs");
    const data = await response.json();
    setChauffeurs(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const livraisonData = {
      colisId,
      vehiculeId,
      chauffeurId,
      dateLivraison,
    };

    try {
      
        // Construction de l'URL avec les paramètres
        const url = `http://localhost:2000/livraisons?colisId=${livraisonData.colisId}&vehiculeId=${livraisonData.vehiculeId}&chauffeurId=${livraisonData.chauffeurId}&dateLivraison=${livraisonData.dateLivraison}`;
      
        // Requête fetch sans body
        const response = await fetch(url, {
          method: "POST", // Le POST est toujours nécessaire ici
          headers: {
            "Content-Type": "application/json", // Facultatif si vous n'envoyez pas de body
          },
        });

      if (response.ok) {
        setSuccessMessage("Livraison ajoutée avec succès !");
        // Réinitialiser le formulaire
        setColisId("");
        setVehiculeId("");
        setChauffeurId("");
        setDateLivraison("");
        setTimeout(() => {
          setSuccessMessage(false);
        }, 2000);
      } else {
        throw new Error("Erreur lors de l'ajout de la livraison");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
    <Header />
      <Container className="mt--7" fluid>
        <Row className="justify-content-center">
          <Col xl="8">
            <Card className="bg-secondary shadow">
              <CardHeader className="bg-white border-0">
                <Row className="align-items-center">
                  <Col xs="8">
                    <h3 className="mb-0">Planifier une Livraison</h3>
                  </Col>
                </Row>
              </CardHeader>
              <CardBody>
                {successMessage && (
                  <Alert color="success" className="text-center">
                    {successMessage}
                  </Alert>
                )}
                <Form onSubmit={handleSubmit}>
                  <h6 className="heading-small text-muted mb-4">
                    Informations de la Livraison
                  </h6>
                  <div className="pl-lg-4">
                    <Row>
                      <Col lg="12">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-colis"
                          >
                            Colis
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-colis"
                            type="select"
                            value={colisId}
                            onChange={(e) => setColisId(e.target.value)}
                          >
                            <option value="">Sélectionnez un colis</option>
                            {colisList.map((colis) => (
                              <option key={colis.id} value={colis.id}>
                                {colis.description}
                              </option>
                            ))}
                          </Input>
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col lg="6">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-vehicule"
                          >
                            Véhicule
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-vehicule"
                            type="select"
                            value={vehiculeId}
                            onChange={(e) => setVehiculeId(e.target.value)}
                          >
                            <option value="">Sélectionnez un véhicule</option>
                            {vehicules.map((vehicule) => (
                              <option key={vehicule.id} value={vehicule.id}>
                                {vehicule.marque} - {vehicule.immatriculation}
                              </option>
                            ))}
                          </Input>
                        </FormGroup>
                      </Col>
                      <Col lg="6">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-chauffeur"
                          >
                            Chauffeur
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-chauffeur"
                            type="select"
                            value={chauffeurId}
                            onChange={(e) => setChauffeurId(e.target.value)}
                          >
                            <option value="">Sélectionnez un chauffeur</option>
                            {chauffeurs.map((chauffeur) => (
                              <option key={chauffeur.id} value={chauffeur.id}>
                                {chauffeur.nom} {chauffeur.prenom}
                              </option>
                            ))}
                          </Input>
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col lg="12">
                        <FormGroup>
                          <label
                            className="form-control-label"
                            htmlFor="input-date-livraison"
                          >
                            Date de Livraison
                          </label>
                          <Input
                            className="form-control-alternative"
                            id="input-date-livraison"
                            type="date"
                            value={dateLivraison}
                            onChange={(e) => setDateLivraison(e.target.value)}
                          />
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col className="text-center">
                        <Button color="primary" type="submit">
                          Ajouter Livraison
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

export default AjouterLivraison;
