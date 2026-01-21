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
import Header from "components/Headers/Header.js";

const Colis = () => {
  const [colis, setColis] = useState([]); // État pour stocker les données des colis
  const [loading, setLoading] = useState(true); // État pour gérer le chargement

  useEffect(() => {
    // Effectuer la requête GET pour récupérer les colis
    axios
      .get("http://localhost:2000/colis") // Remplacez par l'URL de votre API
      .then((response) => {
        setColis(response.data); // Mettre à jour l'état avec les données reçues
        setLoading(false); // Arrêter le chargement
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des données :", error);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Header />
      {/* Contenu de la page */}
      <Container className="mt--7" fluid>
        {/* Table */}
        <Row>
          <div className="col">
            <Card className="shadow">
              <CardHeader className="border-0">
                <h3 className="mb-0">Liste des Colis</h3>
              </CardHeader>
              <Table className="align-items-center table-flush" responsive>
                <thead className="thead-light">
                  <tr>
                    <th scope="col">Description</th>
                    <th scope="col">Poids (kg)</th>
                    <th scope="col">Statut</th>
                    <th scope="col">Client</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="4" className="text-center">
                        Chargement des données...
                      </td>
                    </tr>
                  ) : colis.length > 0 ? (
                    colis.map((item) => (
                      <tr key={item.id}>
                        <td>{item.description}</td>
                        <td>{item.poids}</td>
                        <td>{item.statut}</td>
                        <td>{item.client ? item.client.nom : "Non attribué"}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">
                        Aucun colis trouvé.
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

export default Colis;
