import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // დასაწყისში კალათა ცარიელია
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // 1. პროდუქტის დამატება
    addToCart: (state, action) => {
      const product = action.payload; // პროდუქტი, რომელიც გარედან შემოვიდა
      
      // ვამოწმებთ, არის თუ არა უკვე ეს პროდუქტი კალათაში id-ის მიხედვით
      const existingItem = state.items.find(item => item.id === product.id);

      if (existingItem) {
        // თუ უკვე არის, უბრალოდ ვუზრდით რაოდენობას
        existingItem.quantity += 1;
      } else {
        // თუ არ არის, ვამატებთ მასივში და თავიდან რაოდენობას ვუსვამთ 1-ს
        state.items.push({ ...product, quantity: 1 });
      }
    },

    // 2. პროდუქტის წაშლა
    removeFromCart: (state, action) => {
      const id = action.payload; // აქ თასქად ველოდებით მხოლოდ პროდუქტის ID-ს
      
      // ვფილტრავთ მასივს და ვტოვებთ ყველას, ამ ID-ის გარდა
      state.items = state.items.filter(item => item.id !== id);
    },

    // 3. კალათის სრულად გასუფთავება
    clearCart: (state) => {
      state.items = []; // ვაბრუნებთ ცარიელ მასივს
    }
  }
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;