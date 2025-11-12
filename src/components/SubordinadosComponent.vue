<template>
  <div class="container py-4">
    <div class="table-responsive">
      <table class="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Apellido</th>
            <th>Oficio</th>
            <th>Salario</th>
            <th>Director</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="emp in empleados" :key="emp.idEmpleado">
            <td>{{ emp.idEmpleado }}</td>
            <td>{{ emp.apellido }}</td>
            <td>{{ emp.oficio }}</td>
            <td>{{ emp.salario }}</td>
            <td>{{ emp.director }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import Global from "@/Global";
import ServiceEmpleados from "@/services/ServiceEmpleados";

const service = new ServiceEmpleados();

export default {
  name: "SubordinadosComponent",
  data() {
    return {
      empleados: [],
    };
  },
  methods: {
    getSubordinados() {
      service.getSubordinados().then((response) => {
        this.empleados = response;
      });
    },
  },
  mounted() {
    if (Global.token === "") {
      this.$router.push("/login");
    } else {
      this.getSubordinados();
    }
  },
};
</script>

<style></style>
