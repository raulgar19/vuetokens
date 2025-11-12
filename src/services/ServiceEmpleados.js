import Global from "@/Global";
import axios from "axios";

export default class ServiceEmpleados {
  login(nombre, password) {
    return new Promise(function (resolve) {
      var url = Global.urlApiEmpleados;
      var request = "auth/login";
      var json = {
        userName: nombre,
        password: password,
      };

      axios.post(url + request, json).then((response) => {
        console.log("Iniciando sesión...");
        resolve(response.data);
      });
    });
  }

  getPerfil() {
    return new Promise(function (resolve) {
      var url = Global.urlApiEmpleados;
      var request = "api/empleados/perfilempleado";

      axios
        .get(url + request, {
          headers: { Authorization: "Bearer " + Global.token },
        })
        .then((response) => {
          console.log("Obteniendo datos del perfil...");
          resolve(response.data);
        });
    });
  }

  getSubordinados() {
    return new Promise(function (resolve) {
      var url = Global.urlApiEmpleados;
      var request = "api/empleados/subordinados";

      axios
        .get(url + request, {
          headers: { Authorization: "Bearer " + Global.token },
        })
        .then((response) => {
          console.log("Obteniendo subordinados del empleado...");
          resolve(response.data);
        });
    });
  }
}
