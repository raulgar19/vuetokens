<template>
  <div class="d-flex justify-content-center align-items-center vh-100">
    <div class="card shadow-sm" style="width: 100%; max-width: 420px">
      <div class="card-body">
        <form v-on:submit.prevent="login()">
          <h2 class="h5 text-center mb-4">Iniciar sesión</h2>

          <div class="mb-3">
            <label class="form-label">Usuario</label>
            <input
              type="text"
              class="form-control"
              v-model="nombre"
              placeholder="Ingrese su usuario"
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Contraseña</label>
            <input
              type="password"
              class="form-control"
              v-model="password"
              placeholder="Ingrese su contraseña"
            />
          </div>
          <div>
            <button class="btn btn-success">Iniciar Sesión</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import Global from "@/Global";
import ServiceEmpleados from "@/services/ServiceEmpleados";

const service = new ServiceEmpleados();

export default {
  name: "LoginComponent",
  data() {
    return {
      nombre: "",
      password: "",
    };
  },
  methods: {
    login() {
      service.login(this.nombre, this.password).then((response) => {
        Global.token = response.response;
        this.$router.push("/");
      });
    },
  },
};
</script>

<style></style>
