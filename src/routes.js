/*!
=========================================================
* Argon Dashboard React - v1.2.4
=========================================================
*/

import Index from "views/Index";
import Colis from "views/examples/Colis";
import Chauffeur from "views/examples/Chauffeur";
import Client from "views/examples/Client";
import Register from "views/examples/Register";
import Login from "views/examples/Login";
import ListClient from "views/examples/ListClient";
import Vehicule from "views/examples/Vehicule";
import ListVehicule from "views/examples/ListVehicule";
import ListChauffeur from "views/examples/ListChauffeur";
import ListColis from "views/examples/ListColis";
import Livraison from "views/examples/Livraison";
import ListLivraison from "views/examples/ListLivraison";

const routes = [
  /* ================= ADMIN ================= */

  {
    path: "/index",
    name: "Dashboard",
    icon: "ni ni-tv-2 text-primary",
    component: Index,
    layout: "/admin",
  },
  {
    path: "/client",
    name: "Ajouter Client",
    icon: "ni ni-pin-3 text-orange",
    component: Client,
    layout: "/admin",
  },
  {
    path: "/listClient",
    name: "Liste Clients",
    icon: "ni ni-bullet-list-67 text-red",
    component: ListClient,
    layout: "/admin",
  },
  {
    path: "/colis",
    name: "Ajouter Colis",
    icon: "ni ni-box-2 text-primary",
    component: Colis,
    layout: "/admin",
  },
  {
    path: "/listColis",
    name: "Liste Colis",
    icon: "ni ni-bullet-list-67 text-red",
    component: ListColis,
    layout: "/admin",
  },
  {
    path: "/vehicule",
    name: "Ajouter Véhicule",
    icon: "ni ni-delivery-fast text-blue",
    component: Vehicule,
    layout: "/admin",
  },
  {
    path: "/listVehicule",
    name: "Liste Véhicules",
    icon: "ni ni-bullet-list-67 text-red",
    component: ListVehicule,
    layout: "/admin",
  },
  {
    path: "/chauffeur",
    name: "Ajouter Chauffeur",
    icon: "ni ni-single-02 text-yellow",
    component: Chauffeur,
    layout: "/admin",
  },
  {
    path: "/listChauffeur",
    name: "Liste Chauffeurs",
    icon: "ni ni-bullet-list-67 text-red",
    component: ListChauffeur,
    layout: "/admin",
  },
  {
    path: "/livraison",
    name: "Ajouter Livraison",
    icon: "ni ni-key-25 text-info",
    component: Livraison,
    layout: "/admin",
  },
  {
    path: "/listLivraison",
    name: "Liste Livraisons",
    icon: "ni ni-bullet-list-67 text-red",
    component: ListLivraison,
    layout: "/admin",
  },

  /* ================= AUTH ================= */

  {
    path: "/login",
    name: "Login",
    icon: "ni ni-key-25",
    component: Login,
    layout: "/auth",
  },
  {
    path: "/register",
    name: "Register",
    icon: "ni ni-circle-08",
    component: Register,
    layout: "/auth",
  },
];

export default routes;
