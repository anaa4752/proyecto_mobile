const calcularTiempo = (inicio, fin, finEstimado) => {
  if (!inicio) {
    return { texto: '—', excedido: false };
  }
  let hasta = new Date();
  if (fin) {
    hasta = new Date(fin);
  }
  const minutosTotales = Math.floor((hasta - new Date(inicio)) / 60000);
  const horas = Math.floor(minutosTotales / 60);
  const minutos = minutosTotales % 60;
  let excedido = false;
  if (finEstimado) {
    excedido = hasta > new Date(finEstimado);
  }
  return { texto: `${horas} h ${minutos} min`, excedido: excedido };
};

export { calcularTiempo };
