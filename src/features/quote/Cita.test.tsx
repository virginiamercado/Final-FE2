import Cita from "./Cita";
import { rest } from "msw";
import { setupServer } from "msw/node";
import { fireEvent, screen } from "@testing-library/react";
import { API_URL } from "../../app/constants";
import { render } from "../../test-utils";
import { Provider } from "react-redux";
import { store } from "../../app/store";
import { text } from "stream/consumers";
import userEvent from "@testing-library/user-event";

export const handlers = [
  rest.get(API_URL, (req, res, ctx) => {
    return res(
      ctx.delay(150),
      ctx.json([
        {
          character: "Lisa Simpson",
          quote: "In theory, Communism works! In theory.",
          image:
            "https://cdn.glitch.com/3c3ffadc-3406-4440-bb95-d40ec8fcde72%2FHomerSimpson.png?1497567511939",
          characterDirection: "Right",
        },
      ])
    );
  }),
];

const server = setupServer(...handlers);
beforeAll(() => {
  server.listen();
});

describe("Componente Cita", () => {
  test('Debería renderizar correctamente', async () => { 
    render(
    <Provider store={store}>
      <Cita />
    </Provider>)
    expect(await screen.findByText("No se encontro ninguna cita")).toBeInTheDocument();
    }); 


  test("Búsqueda y visualización de una cita de un personaje, indicando el nombre de dicho personaje", async () => {
    render(
      <Provider store={store}>
        <Cita />
      </Provider>
    );
    const inputCita = screen.getByTestId("input-cita");
    const botonCita = screen.getByTestId("boton-cita");
    const user = userEvent.setup();
    user.type(inputCita, "Lisa Simpson");
    user.click(botonCita);

    expect(await screen.findByText("Lisa Simpson")).toBeInTheDocument();
  })
  test("Obtener una cita aleatoria sin indicar personaje", async () => {
    render(
      <Provider store={store}>
        <Cita />
      </Provider>
    );
    const botonCita = screen.getByTestId("boton-cita");
    const user = userEvent.setup();
    user.click(botonCita);

    expect(await screen.getByTestId("contenido-cita")).not.toBeEmptyDOMElement;
  })
  
  test("Al presionar el botón borrar, debería eliminar la cita mostrada", async () => {
    render(
      <Provider store={store}>
        <Cita />
      </Provider>
    );
    const botonCita = screen.getByTestId("boton-cita");
    const botonborrar = screen.getByTestId("boton-borrar");
    const user = userEvent.setup();
    user.click(botonCita);
    user.click(botonborrar);


    expect(await screen.findByText("No se encontro ninguna cita")).toBeInTheDocument;
  })
  
  test("Al ingresar un valor numérico, debería mostrar un mensaje de error", async () => {
    render(
      <Provider store={store}>
        <Cita />
      </Provider>
    );
    const inputCita = screen.getByTestId("input-cita");
    const botonCita = screen.getByTestId("boton-cita");
    const user = userEvent.setup();
    user.type(inputCita, "5");
    user.click(botonCita);

    expect(await screen.findByText("Por favor ingrese un nombre válido")).toBeInTheDocument;
  })
  test("Al ingresar un nombre no válido, debería mostrar un mensaje de error", async () => {
    render(
      <Provider store={store}>
        <Cita />
      </Provider>
    );
    const inputCita = screen.getByTestId("input-cita");
    const botonCita = screen.getByTestId("boton-cita");
    const user = userEvent.setup();
    user.type(inputCita, "Virginia");
    user.click(botonCita);

    expect(await screen.findByText("Por favor ingrese un nombre válido")).toBeInTheDocument;
  })
  test("Al ingresar una letra en el input, el botón debería cambiar a mostrar Obtener cita", async () => {
    render(
      <Provider store={store}>
        <Cita />
      </Provider>);
    const inputCita = screen.getByTestId("input-cita");
    const user = userEvent.setup();
    user.type(inputCita, "H");

    ;
    expect(await screen.findByText("Obtener Cita")).toBeInTheDocument;
  })
  test("El botón de Obtener cita debe tener color  #fdd835", async () => {
    render(
      <Provider store={store}>
        <Cita />
      </Provider>
    );
   expect(await screen.getByTestId("boton-cita")).toHaveStyle(`background-color: #fdd835`);
  })
}
  );
 

