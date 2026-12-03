import { Pila } from "../estructuras/Pila-d2.js";

//mc-7.2-d2
export class Editor {
  constructor(registroClinico) {
    this.registro = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);

    this.pilaDeshacer.apilar({
      tipo: "AGREGAR",
      mascota,
      atencion,
    });

    // Regla: cualquier acción nueva vacía la pila de rehacer
    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.historiales.get(mascota);
    if (!historial) return null;

    const atencionEliminada = historial.eliminar(condicion);

    if (atencionEliminada !== null) {
      this.pilaDeshacer.apilar({
        tipo: "ELIMINAR",
        mascota,
        atencion: atencionEliminada,
      });

      // Regla: cualquier acción nueva vacía la pila de rehacer
      this.pilaRehacer = new Pila();
    }

    return atencionEliminada;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return false;
    }

    const accion = this.pilaDeshacer.desapilar();
    const historial = this.registro.historiales.get(accion.mascota);

    if (accion.tipo === "AGREGAR") {
      // Revertir agregar -> eliminar esa atención específica
      historial.eliminar((item) => item === accion.atencion);
    } else if (accion.tipo === "ELIMINAR") {
      // Revertir eliminar -> volver a registrar la atención
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    }

    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return false;
    }

    const accion = this.pilaRehacer.desapilar();

    if (accion.tipo === "AGREGAR") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === "ELIMINAR") {
      const historial = this.registro.historiales.get(accion.mascota);
      historial.eliminar((item) => item === accion.atencion);
    }

    this.pilaDeshacer.apilar(accion);
    return true;
  }
}