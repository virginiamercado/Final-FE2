import { useEffect, useState } from "react";
import { obtenerNoticias } from "./fakeRest";
import ModalNoticia from "./ModalNoticia";
import { formatearTitulo, CalcularTiempoTranscurrido } from "./newsHelpers";
import {
  TarjetaNoticia,
  FechaTarjetaNoticia,
  DescripcionTarjetaNoticia,
  ImagenTarjetaNoticia,
  TituloTarjetaNoticia,
  ContenedorNoticias,
  ListaNoticias,
  TituloNoticias,
  BotonLectura,
} from "./styled";

export interface INoticiasNormalizadas {
  id: number;
  titulo: string;
  descripcion: string;
  fecha: number | string;
  esPremium: boolean;
  imagen: string;
  descripcionCorta?: string;
}

const Noticias = () => {
  const [noticias, setNoticias] = useState<INoticiasNormalizadas[]>([]);
  const [modal, setModal] = useState<INoticiasNormalizadas | null>(null);

  useEffect(() => {
    const obtenerInformacion = async () => {
      const respuesta = await obtenerNoticias();
      // se cambia el argumento "n" por "noticia" para que sea descriptivo
      const data = respuesta.map((noticia) => {
        // Se crean dos funciones: para formatear el título de la noticia y para el cálculo de tiempo transcurrido en base al principio de responsabilidad única
        const titulo = formatearTitulo(noticia.titulo);
        const minutosTranscurridos = CalcularTiempoTranscurrido(noticia.fecha);

        return {
          id: noticia.id,
          titulo,
          descripcion: noticia.descripcion,
          fecha: `Hace ${minutosTranscurridos} minutos`,
          esPremium: noticia.esPremium,
          imagen: noticia.imagen,
          descripcionCorta: noticia.descripcion.substring(0, 100),
        };
      });

      setNoticias(data);
    };

    obtenerInformacion();
  }, []);


  return (
    <ContenedorNoticias>
      <TituloNoticias>Noticias de los Simpsons</TituloNoticias>
      <ListaNoticias>
        {noticias.map((noticia) => (
          <TarjetaNoticia key={noticia.titulo}>
            <ImagenTarjetaNoticia src={noticia.imagen} alt="new-image" />
            <TituloTarjetaNoticia>{noticia.titulo}</TituloTarjetaNoticia>
            <FechaTarjetaNoticia>{noticia.fecha}</FechaTarjetaNoticia>
            <DescripcionTarjetaNoticia>
              {noticia.descripcionCorta}
            </DescripcionTarjetaNoticia>
            <BotonLectura onClick={() => setModal(noticia)}>Ver más</BotonLectura>
          </TarjetaNoticia>
        ))}
        {//Se crea un nuevo componente ModalNoticia para el renderizado de modal premium y no premium 
        modal && (
          <ModalNoticia
            esPremium={modal.esPremium}
            setModal={setModal}
            imagen={modal.imagen}
            titulo={modal.titulo}
            descripcion={modal.descripcion}
          />
        )}
      </ListaNoticias>
    </ContenedorNoticias>
  );
};

export default Noticias;
