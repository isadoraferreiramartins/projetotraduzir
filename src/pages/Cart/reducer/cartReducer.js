import { ActionTypes } from "../../../redux/constants/action-type";

// Estado inicial do carrinho
const initialState = {
  cart: [], // cada item: { id, title, price, quantity }
  totalPrice: 0,
};

// Função para calcular o total do carrinho
const calcularTotal = (cart) => {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
};

export const cartReducer = (state = initialState, { type, payload }) => {
  let carrinhoAtualizado;

  switch (type) {

    // Adicionar produto ao carrinho
    case ActionTypes.ADD_TO_CART: {
      const produtoExistente = state.cart.find(
        (item) => item.id === payload.product.id
      );

      if (produtoExistente) {
        // Se já existir, aumenta a quantidade
        carrinhoAtualizado = state.cart.map((item) =>
          item.id === payload.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Se não existir, adiciona com quantidade 1
        carrinhoAtualizado = [
          ...state.cart,
          { ...payload.product, quantity: 1 },
        ];
      }

      return {
        ...state,
        cart: carrinhoAtualizado,
        totalPrice: calcularTotal(carrinhoAtualizado),
      };
    }

    // Remover produto do carrinho
    case ActionTypes.REMOVE_FROM_CART:
      carrinhoAtualizado = state.cart.filter(
        (item) => item.id !== payload.id
      );

      return {
        ...state,
        cart: carrinhoAtualizado,
        totalPrice: calcularTotal(carrinhoAtualizado),
      };

    // Aumentar quantidade
    case ActionTypes.INCREASE_QUANTITY:
      carrinhoAtualizado = state.cart.map((item) =>
        item.id === payload.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      return {
        ...state,
        cart: carrinhoAtualizado,
        totalPrice: calcularTotal(carrinhoAtualizado),
      };

    // Diminuir quantidade
    case ActionTypes.DECREASE_QUANTITY:
      carrinhoAtualizado = state.cart
        .map((item) =>
          item.id === payload.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0); // Remove se quantidade for 0

      return {
        ...state,
        cart: carrinhoAtualizado,
        totalPrice: calcularTotal(carrinhoAtualizado),
      };

    default:
      return state;
  }
};