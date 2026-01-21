import React from "react";
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonAvatar,
  IonImg,
  IonItem,
  IonLabel,
  IonMenuButton,
} from "@ionic/react";

const AdminNavbar = () => {
  return (
    <IonHeader>
      <IonToolbar color="dark">
        {/* Bouton menu (pour Ionic menu si tu en as un) */}
        <IonButtons slot="start">
          <IonMenuButton />
        </IonButtons>

        {/* Titre ou logo */}
        <IonTitle>Architecture Logicielle</IonTitle>

        {/* Avatar utilisateur */}
        <IonButtons slot="end">
          <IonItem lines="none">
            <IonAvatar slot="start">
              <IonImg src="/assets/img/theme/team-1-800x800.jpg" />
            </IonAvatar>
            <IonLabel className="ion-hide-sm-down">
              Architecture Logicielle
            </IonLabel>
          </IonItem>
        </IonButtons>
      </IonToolbar>
    </IonHeader>
  );
};

export default AdminNavbar;
