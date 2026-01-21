import React from "react";
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonImg,
  IonMenuButton,
} from "@ionic/react";
import {
  homeOutline,
  personAddOutline,
  logInOutline,
  personOutline,
} from "ionicons/icons";
import { Link } from "react-router-dom";

const AdminNavbar = () => {
  return (
    <IonHeader>
      <IonToolbar color="dark">
        {/* Bouton menu (ouvre le sidebar Ionic) */}
        <IonButtons slot="start">
          <IonMenuButton />
        </IonButtons>

        {/* Logo */}
        <IonTitle>
          <Link to="/">
            <IonImg
              src="/assets/img/brand/argon-react-white.png"
              style={{ height: "32px" }}
            />
          </Link>
        </IonTitle>

        {/* Navigation */}
        <IonButtons slot="end">
          <IonButton routerLink="/">
            <IonIcon icon={homeOutline} slot="start" />
            Dashboard
          </IonButton>

          <IonButton routerLink="/auth/register">
            <IonIcon icon={personAddOutline} slot="start" />
            Register
          </IonButton>

          <IonButton routerLink="/auth/login">
            <IonIcon icon={logInOutline} slot="start" />
            Login
          </IonButton>

          <IonButton routerLink="/admin/user-profile">
            <IonIcon icon={personOutline} slot="start" />
            Profile
          </IonButton>
        </IonButtons>
      </IonToolbar>
    </IonHeader>
  );
};

export default AdminNavbar;
