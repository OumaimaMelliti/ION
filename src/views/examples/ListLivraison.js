import React, { useState, useEffect } from "react";
import axios from "axios";
// reactstrap components
import {
  Card,
  CardHeader,
  CardFooter,
  Pagination,
  PaginationItem,
  PaginationLink,
  Table,
  Container,
  Row,
} from "reactstrap";
// core components
import Header from "components/Headers/Header.js";

const LivraisonTable = () => {
  const [livraisons, setLivraisons] = useState([]); // État pour stocker les données des livraisons
  const [loading, setLoading] = useState(true); // État pour gérer le chargement

  useEffect(() => {
    // Effectuer la requête GET pour récupérer les livraisons
    axios
      .get("http://localhost:2000/livraisons") // Remplacez l'URL par celle de votre backend
      .then((response) => {
        setLivraisons(response.data); // Mettre à jour l'état avec les données reçues
        setLoading(false); // Arrêter le chargement
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des données :", error);
        setLoading(false);
      });
  }, []); // [] pour exécuter l'effet uniquement après le premier rendu

  return (
    <>
      <Header />
      {/* Contenu de la page */}
      <Container className="mt--7" fluid>
        {/* Tableau */}
        <Row>
          <div className="col">
            <Card className="shadow">
              <CardHeader className="border-0">
                <h3 className="mb-0">Liste des Livraisons</h3>
              </CardHeader>
              <Table className="align-items-center table-flush" responsive>
                <thead className="thead-light">
                  <tr>
                    <th scope="col">Date Livraison</th>
                    <th scope="col">Statut</th>
                    <th scope="col">Chauffeur</th>
                    <th scope="col">Véhicule</th>
                    <th scope="col">Colis</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="text-center">
                        Chargement des données...
                      </td>
                    </tr>
                  ) : livraisons.length > 0 ? (
                    livraisons.map((livraison) => (
                      <tr key={livraison.id}>
                        <td>{livraison.dateLivraison}</td>
                        <td>{livraison.statut}</td>
                        <td>
                          {livraison.chauffeur
                            ? `${livraison.chauffeur.nom} `
                            : "N/A"}
                        </td>
                        <td>
                          {livraison.vehicule
                            ? `${livraison.vehicule.marque} (${livraison.vehicule.immatriculation})`
                            : "N/A"}
                        </td>
                        <td>
                          {livraison.colis
                            ? livraison.colis.description
                            : "N/A"}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">
                        Aucune livraison trouvée.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
              <CardFooter className="py-4">
                <nav aria-label="...">
                  <Pagination
                    className="pagination justify-content-end mb-0"
                    listClassName="justify-content-end mb-0"
                  >
                    <PaginationItem className="disabled">
                      <PaginationLink
                        href="#pablo"
                        onClick={(e) => e.preventDefault()}
                        tabIndex="-1"
                      >
                        <i className="fas fa-angle-left" />
                        <span className="sr-only">Précédent</span>
                      </PaginationLink>
                    </PaginationItem>
                    <PaginationItem className="active">
                      <PaginationLink
                        href="#pablo"
                        onClick={(e) => e.preventDefault()}
                      >
                        1
                      </PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink
                        href="#pablo"
                        onClick={(e) => e.preventDefault()}
                      >
                        2
                      </PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink
                        href="#pablo"
                        onClick={(e) => e.preventDefault()}
                      >
                        <i className="fas fa-angle-right" />
                        <span className="sr-only">Suivant</span>
                      </PaginationLink>
                    </PaginationItem>
                  </Pagination>
                </nav>
              </CardFooter>
            </Card>
          </div>
        </Row>
      </Container>
    </>
  );
};

export default LivraisonTable;
