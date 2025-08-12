const tareaConRetraso = (min, max, mensajeListo, mensajeError) => {
  return new Promise((resolve, reject) => {
    const tiempo = (Math.random() * (max - min) + min).toFixed(0); //Segundos
    const fallo = Math.random() < 0.2; // 20% de probabilidad de fallo
    setTimeout(() => {
      if (fallo) {
        reject(new Error(mensajeError));
      } else {
        resolve(`${mensajeListo} en ${tiempo} segundos`);
      }
    }, tiempo * 1000);
  });
};

//funciones de la cafeteria
const prepararCafe = () =>
  tareaConRetraso(1, 3, "Café listo", "Error al preparar el café");
const tostarPan = () =>
  tareaConRetraso(2, 5, "Pan tostado", "Error al tostar el pan");
const exprimirJugo = () =>
  tareaConRetraso(3, 6, "Jugo listo", "Error al preparar el jugo");

const realizarPedidoThen = () => {
  const resultados = [];

  prepararCafe()
    .then((res) => {
      console.log(res);
      resultados.push(res);
      return tostarPan();
    })
    .catch((err) => {
      console.log(err);
      resultados.push(err);
      return tostarPan();
    })
    .then((res) => {
      console.log(res);
      resultados.push(res);
      return exprimirJugo();
    })
    .catch((err) => {
      console.log(err);
      resultados.push(err);
      return exprimirJugo();
    })
    .then((res) => {
      console.log(res);
      resultados.push(res);
    })
    .catch((err) => {
      console.log(err);
      resultados.push(err);
    })
    .finally(() => resumenPedido(resultados));
};

const realizarPedidoAsync = async () => {
  const resultados = [];

  try {
    const cafe = await prepararCafe();
    console.log(cafe);
    resultados.push(cafe);
  } catch (error) {
    console.log(error);
    resultados.push(error);
  }

  try {
    const pan = await tostarPan();
    console.log(pan);
    resultados.push(pan);
  } catch (error) {
    console.log(error);
    resultados.push(error);
  }

  try {
    const jugo = await exprimirJugo();
    console.log(jugo);
    resultados.push(jugo);
  } catch (error) {
    console.log(error);
    resultados.push(error);
  }

  resumenPedido(resultados);
};
const resumenPedido = (resultados) => {
  console.log("\n=== Resumen del Pedido ===");
  resultados.forEach((item) => {
    // Convertir a string para manejar tanto strings como objetos Error
    const mensaje = item instanceof Error ? item.message : String(item);
    if (mensaje.includes("listo")) {
      console.log(`✅ ${mensaje}`);
    } else {
      console.log(`❌ ${mensaje}`);
    }
  });
};
const realizarPedidoParalelo = async () => {
  const resultados = await Promise.allSettled([
    prepararCafe(),
    tostarPan(),
    exprimirJugo(),
  ]);

  const mensajes = resultados.map((res, i) => {
    if (res.status === "fulfilled") {
      return res.value;
    } else {
      return res.reason instanceof Error ? res.reason.message : String(res.reason);
    }
  });

  mensajes.forEach((msg) => console.log(msg));
  resumenPedido(mensajes);
};
console.log("\n--- Pedido con .then() ---");
realizarPedidoThen();

setTimeout(() => {
  console.log("\n--- Pedido con async/await ---");
  realizarPedidoAsync();
}, 5000);

setTimeout(() => {
  console.log("\n--- Pedido en paralelo con Promise.allSettled() ---");
  realizarPedidoParalelo();
}, 10000);
