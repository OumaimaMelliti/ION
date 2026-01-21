import React from "react";
import {
  IonGrid,
  IonRow,
  IonCol,
} from "@ionic/react";

const Header = () => {
  return (
    <div
      style={{
        background: "linear-gradient(87deg, #11cdef 0, #1171ef 100%)",
        paddingTop: "2rem",
        paddingBottom: "8rem",
      }}
    >
      <IonGrid>
        <div className="header-body">
          {/* Card stats (à ajouter ici) */}
          <IonRow>
            <IonCol size="12">
              {/* Exemple : statistiques */}
            </IonCol>
          </IonRow>
        </div>
      </IonGrid>
    </div>
  );
};

export default Header;
