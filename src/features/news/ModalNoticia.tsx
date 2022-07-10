import React, { SetStateAction, useState } from "react";
import { SuscribeImage, CloseButton as Close } from "../../assets";
import { INoticiasNormalizadas } from "./Noticias";

import {
  CloseButton,
  TarjetaModal,
  ContenedorModal,
  DescripcionModal,
  ImagenModal,
  TituloModal,
  BotonSuscribir,
  CotenedorTexto,
} from "./styled";

interface IpropsNoticias {
  titulo: string;
  imagen: string;
  esPremium: boolean;
  descripcion: string;
  setModal: React.Dispatch<SetStateAction<INoticiasNormalizadas | null>>;
}

const ModalNoticia:React.FC<IpropsNoticias> = (props: IpropsNoticias) => {
  const tituloPremium = "Suscríbete a nuestro Newsletter";
  const descripcionPremiun =
    "Suscríbete a nuestro newsletter y recibe noticias de nuestros personajes favoritos.";

  return (
    <ContenedorModal>
      <TarjetaModal>
        <CloseButton onClick={() => props.setModal(null)}>
          <img // Se reemplaza el icono del botón para cumplir con el "contrast radio" de "Non-text Constrast (AA)"
            src={Close}
            alt="close-button"
          />
        </CloseButton>
        <ImagenModal
          src={props.esPremium ? SuscribeImage : props.imagen}
          alt={props.esPremium ? "mr-burns-excelent" : "news-image"}
        />
        <CotenedorTexto>
          <TituloModal>
            {props.esPremium ? tituloPremium : props.titulo}
          </TituloModal>
          <DescripcionModal>
            {props.esPremium ? descripcionPremiun : props.descripcion}
          </DescripcionModal>
          {props.esPremium && (
            //Se agrega estilo onhover al botón "Suscríbete"
            <BotonSuscribir
              onClick={() =>
                setTimeout(() => {
                  alert("Suscripto!");
                  props.setModal(null);
                }, 500)
              }
            >
              Suscríbete
            </BotonSuscribir>
          )}
        </CotenedorTexto>
      </TarjetaModal>
    </ContenedorModal>
  );
};

export default ModalNoticia;
