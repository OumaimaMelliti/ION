import React from "react";
import {
  IonFooter,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonButtons,
  IonButton,
  IonText,
} from "@ionic/react";

const AuthFooter = () => {
  return (
    <IonFooter>
      <IonToolbar>
        <IonGrid>
          <IonRow className="ion-align-items-center">
            {/* Copyright */}
            <IonCol size="12" sizeXl="6" className="ion-text-center ion-text-xl-left">
              <IonText color="medium">
                © {new Date().getFullYear()}{" "}
                <a
                  href="https://www.creative-tim.com?ref=adr-auth-footer"
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontWeight: "bold", marginLeft: "4px" }}
                >
                  Creative Tim
                </a>
              </IonText>
            </IonCol>

            {/* Links */}
            <IonCol size="12" sizeXl="6" className="ion-text-center ion-text-xl-right">
              <IonButtons>
                <IonButton
                  fill="clear"
                  href="https://www.creative-tim.com?ref=adr-auth-footer"
                  target="_blank"
                >
                  Creative Tim
                </IonButton>

                <IonButton
                  fill="clear"
                  href="https://www.creative-tim.com/presentation?ref=adr-auth-footer"
                  target="_blank"
                >
                  About Us
                </IonButton>

                <IonButton
                  fill="clear"
                  href="http://blog.creative-tim.com?ref=adr-auth-footer"
                  target="_blank"
                >
                  Blog
                </IonButton>

                <IonButton
                  fill="clear"
                  href="https://github.com/creativetimofficial/argon-dashboard/blob/master/LICENSE.md?ref=adr-auth-footer"
                  target="_blank"
                >
                  MIT License
                </IonButton>
              </IonButtons>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonToolbar>
    </IonFooter>
  );
};

export default AuthFooter;
