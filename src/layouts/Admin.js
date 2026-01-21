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
import { Container } from "reactstrap";

/* Core components */
import AdminNavbar from "components/Navbars/AdminNavbar";
import AdminFooter from "components/Footers/AdminFooter";
import Sidebar from "components/Sidebar/Sidebar";

import routes from "routes";

const Admin = (props) => {
  const location = useLocation();

  /**
   * Scroll automatique lors du changement de page
   */
  React.useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
  }, [location]);

  /**
   * Génération des routes Admin (React Router v5)
   */
  const getRoutes = (routes) =>
    routes.map((prop, key) =>
      prop.layout === "/admin" ? (
        <Route
          path={prop.layout + prop.path}
          component={prop.component}
          key={key}
        />
      ) : null
    );

  /**
   * Récupération du titre de la page active
   */
  const getBrandText = (pathname) => {
    for (let i = 0; i < routes.length; i++) {
      if (pathname.indexOf(routes[i].layout + routes[i].path) !== -1) {
        return routes[i].name;
      }
    }
    return "Admin";
  };

  return (
    <IonPage>
      {/* Sidebar */}
      <Sidebar
        {...props}
        routes={routes}
        logo={{
          innerLink: "/admin/index",
          imgSrc: require("../assets/img/brand/argon-react.png"),
          imgAlt: "Logo",
        }}
      />

      {/* Contenu principal */}
      <IonContent fullscreen className="main-content">
        <AdminNavbar
          {...props}
          brandText={getBrandText(location.pathname)}
        />

        {/* Routes Admin */}
        <Switch>
          {getRoutes(routes)}
          <Redirect from="*" to="/admin/index" />
        </Switch>

        {/* Footer */}
        <Container fluid>
          <AdminFooter />
        </Container>
      </IonContent>
    </IonPage>
  );
};

export default Admin;
