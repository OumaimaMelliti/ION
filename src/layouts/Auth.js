/*!
=========================================================
* Argon Dashboard React - v1.2.4
=========================================================
*/

import React from "react";
import { useLocation, Switch, Route, Redirect } from "react-router-dom";

/* Ionic */
import { IonPage, IonContent } from "@ionic/react";

/* Reactstrap */
import { Container, Row, Col } from "reactstrap";

/* Core components */
import AuthNavbar from "components/Navbars/AuthNavbar";
import AuthFooter from "components/Footers/AuthFooter";

import routes from "routes";

const Auth = () => {
  const location = useLocation();

  /**
   * Background spécifique aux pages Auth
   */
  React.useEffect(() => {
    document.body.classList.add("bg-default");
    return () => {
      document.body.classList.remove("bg-default");
    };
  }, []);

  /**
   * Reset du scroll à chaque changement de page
   */
  React.useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
  }, [location]);

  /**
   * Génération dynamique des routes Auth (React Router v5)
   */
  const getRoutes = (routes) =>
    routes.map((prop, key) =>
      prop.layout === "/auth" ? (
        <Route
          path={prop.layout + prop.path}
          component={prop.component}
          key={key}
        />
      ) : null
    );

  return (
    <IonPage>
      <IonContent fullscreen className="main-content">
        <AuthNavbar />

        {/* Header */}
        <div className="header bg-gradient-info py-7 py-lg-8">
          <Container>
            <div className="header-body text-center mb-7">
              <Row className="justify-content-center">
                <Col lg="5" md="6">
                  <h1 className="text-white">Welcome!</h1>
                  <p className="text-lead text-light">
                    Use these awesome forms to login or create new account in
                    your project for free.
                  </p>
                </Col>
              </Row>
            </div>
          </Container>

          {/* SVG Separator */}
          <div className="separator separator-bottom separator-skew zindex-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              viewBox="0 0 2560 100"
            >
              <polygon
                className="fill-default"
                points="2560 0 2560 100 0 100"
              />
            </svg>
          </div>
        </div>

        {/* Page Content */}
        <Container className="mt--8 pb-5">
          <Row className="justify-content-center">
            <Switch>
              {getRoutes(routes)}
              <Redirect from="*" to="/auth/login" />
            </Switch>
          </Row>
        </Container>

        <AuthFooter />
      </IonContent>
    </IonPage>
  );
};

export default Auth;
