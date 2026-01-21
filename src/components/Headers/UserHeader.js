import React from "react";
import {
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
} from "@ionic/react";

const UserHeader = () => {
  return (
    <div
      style={{
        minHeight: "200px",
        backgroundImage: "url(/assets/img/theme/react.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        position: "relative",
      }}
      className="ion-padding"
    >
      {/* Mask (overlay) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(87deg, #172b4d 0, #1a174d 100%)",
          opacity: 0.8,
        }}
      />

      {/* Contenu */}
      <IonGrid
        style={{
          position: "relative",
          height: "100%",
          display: "flex",
          alignItems: "center",
        }}
      >
        <IonRow>
          <IonCol size="12" sizeMd="10" sizeLg="7">
            {/* Tu peux ajouter ici : nom utilisateur, bouton, etc */}
          </IonCol>
        </IonRow>
      </IonGrid>
    </div>
  );
};

export default UserHeader;
