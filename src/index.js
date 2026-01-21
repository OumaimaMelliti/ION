/*!
=========================================================
* Argon Dashboard React - v1.2.4
=========================================================
*/

import React from "react";
import ReactDOM from "react-dom/client";
import { Route, Routes,Switch, Navigate ,Redirect } from "react-router-dom";

/* Ionic */
import { IonApp, IonRouterOutlet } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";

/* Argon CSS */
import "assets/plugins/nucleo/css/nucleo.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "assets/scss/argon-dashboard-react.scss";

/* Core Ionic CSS */
import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";
import "@ionic/react/css/padding.css";
import "@ionic/react/css/flex-utils.css";

/* Layouts */
import AdminLayout from "layouts/Admin";
import AuthLayout from "layouts/Auth";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>
        <Switch>
          <Route path="/admin/*" element={<AdminLayout />} />
          <Route path="/auth/*" element={<AuthLayout />} />
          <Redirect from="/" to="/admin/index" />
        </Switch>
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);
