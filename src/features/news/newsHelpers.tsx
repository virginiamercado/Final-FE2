export function formatearTitulo(titulo: string) {
    return titulo
      .split(" ")
      .map((str) => {
        return str.charAt(0).toUpperCase() + str.slice(1);
      })
      .join(" ");
  }
  export function CalcularTiempoTranscurrido(fechaNoticia: any) {
    const ahora = new Date();
    const minutosTranscurridos = Math.floor(
      (ahora.getTime() - fechaNoticia.getTime()) / 60000
    );
    return minutosTranscurridos;
  }