import React from "react";
import {
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonMenuToggle,
  IonAvatar,
  IonImg,
  IonLabel,
  IonIcon,
} from "@ionic/react";
import { notificationsOutline, personOutline, logOutOutline } from "ionicons/icons";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const Sidebar = ({ routes, logo }) => {
  return (
    <IonMenu side="start" contentId="main" type="overlay">
      <IonHeader>
        <IonToolbar>
          {logo && (
            <IonTitle>
              {logo.innerLink ? (
                <Link to={logo.innerLink}>
                  <IonImg src={logo.imgSrc} alt={logo.imgAlt} />
                </Link>
              ) : logo.outterLink ? (
                <a href={logo.outterLink} target="_blank" rel="noreferrer">
                  <IonImg src={logo.imgSrc} alt={logo.imgAlt} />
                </a>
              ) : null}
            </IonTitle>
          )}
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonList>
          {/* Liens de navigation */}
          {routes.map((route, idx) => (
            <IonMenuToggle key={idx} autoHide={false}>
              <IonItem routerLink={route.layout + route.path} routerDirection="none">
                <IonLabel>{route.name}</IonLabel>
              </IonItem>
            </IonMenuToggle>
          ))}

          {/* Section utilisateur */}
          <IonMenuToggle autoHide={false}>
            <IonItem lines="none">
              <IonAvatar slot="start">
                <IonImg src="/assets/img/theme/team-1-800x800.jpg" />
              </IonAvatar>
              <IonLabel>
                Welcome!
              </IonLabel>
            </IonItem>
          </IonMenuToggle>

          <IonMenuToggle autoHide={false}>
            <IonItem routerLink="/profile">
              <IonIcon icon={personOutline} slot="start" />
              My Profile
            </IonItem>
          </IonMenuToggle>

          <IonMenuToggle autoHide={false}>
            <IonItem routerLink="/notifications">
              <IonIcon icon={notificationsOutline} slot="start" />
              Notifications
            </IonItem>
          </IonMenuToggle>

          <IonMenuToggle autoHide={false}>
            <IonItem button onClick={() => console.log("Logout clicked")}>
              <IonIcon icon={logOutOutline} slot="start" />
              Logout
            </IonItem>
          </IonMenuToggle>
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

// PropTypes pour JS
Sidebar.propTypes = {
  routes: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string,
      layout: PropTypes.string,
      name: PropTypes.string,
      icon: PropTypes.string,
    })
  ),
  logo: PropTypes.shape({
    innerLink: PropTypes.string,
    outterLink: PropTypes.string,
    imgSrc: PropTypes.string.isRequired,
    imgAlt: PropTypes.string.isRequired,
  }),
};

Sidebar.defaultProps = {
  routes: [],
};

export default Sidebar;
