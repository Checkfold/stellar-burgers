import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { orderBurgerApi } from '../../utils/burger-api';
import { TOrder } from '../../utils/types';
import { getCookie } from '../../utils/cookie';

type TOrderState = {
  order: TOrder | null;
  orderNumber: number | null;
  loading: boolean;
  error: string | null;
};

export const initialState: TOrderState = {
  order: null,
  orderNumber: null,
  loading: false,
  error: null
};

export const createOrder = createAsyncThunk(
  'order/createOrder',
  async (ingredientIds: string[], { rejectWithValue }) => {
    const bunCount = ingredientIds.filter(
      (id, index, arr) => arr.indexOf(id) !== index
    ).length;

    if (bunCount === 0) {
      console.error('ОШИБКА: В заказе нет булочки!');
      return rejectWithValue('Добавьте булочку для оформления заказа');
    }

    if (ingredientIds.length === 0) {
      console.error('ОШИБКА: Пустой заказ!');
      return rejectWithValue('Добавьте ингредиенты для оформления заказа');
    }

    try {
      const response = await orderBurgerApi(ingredientIds);
      return response.order;
    } catch (error: any) {
      console.error('ОШИБКА при создании заказа:', error);
      console.error('Сообщение ошибки:', error.message);
      console.error('Полная ошибка:', error);
      return rejectWithValue(error.message || 'Ошибка создания заказа');
    }
  }
);

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearOrder: (state) => {
      state.order = null;
      state.orderNumber = null;
      state.loading = false;
      state.error = null;
    },
    clearOrderError: (state) => {
      state.error = null;
    },
    resetOrderLoading: (state) => {
      state.loading = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        console.log('createOrder.pending: начинаю загрузку');
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        console.log(
          'createOrder.fulfilled: заказ создан',
          action.payload?.number
        );
        state.loading = false;
        state.order = action.payload;
        state.orderNumber = action.payload?.number || null;
      })
      .addCase(createOrder.rejected, (state, action) => {
        console.log('createOrder.rejected: ошибка', action.payload);
        state.loading = false;
        state.error = (action.payload as string) || 'Ошибка создания заказа';
        setTimeout(() => {
          state.error = null;
        }, 5000);
      });
  }
});

export const { clearOrder, clearOrderError, resetOrderLoading } =
  orderSlice.actions;
export default orderSlice.reducer;
