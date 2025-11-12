<template>
  <div class="container py-4">
    <div v-if="!empleado" class="text-center py-5">Cargando perfil...</div>

    <div v-else class="card mx-auto" style="max-width: 720px">
      <div class="card-header">
        <strong>Perfil del empleado</strong>
        <span class="text-muted"> — {{ empleado.idEmpleado }}</span>
      </div>
      <div class="card-body">
        <dl class="row mb-0">
          <dt class="col-sm-4">ID</dt>
          <dd class="col-sm-8">{{ empleado.idEmpleado }}</dd>

          <dt class="col-sm-4">Apellido</dt>
          <dd class="col-sm-8">{{ empleado.apellido }}</dd>

          <dt class="col-sm-4">Oficio</dt>
          <dd class="col-sm-8">{{ empleado.oficio }}</dd>

          <dt class="col-sm-4">Salario</dt>
          <dd class="col-sm-8">{{ empleado.salario }}</dd>

          <dt class="col-sm-4" v-if="empleado.director !== 0">Director</dt>
          <dd class="col-sm-8" v-if="empleado.director !== 0">
            {{ empleado.director }}
          </dd>
        </dl>
      </div>
    </div>
  </div>
</template>

<script>
import Global from "@/Global";
import ServiceEmpleados from "@/services/ServiceEmpleados";

const service = new ServiceEmpleados();

export default {
  name: "PerfilComponent",
  data() {
    return {
      empleado: null,
    };
  },
  methods: {
    getPerfil() {
      service.getPerfil().then((response) => {
        this.empleado = response;
      });
    },
  },
  mounted() {
    if (Global.token === "") {
      this.$router.push("/login");
    } else {
      this.getPerfil();
    }
  },
};
</script>

<style></style>
