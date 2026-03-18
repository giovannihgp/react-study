import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const URL = "http://localhost:3003/api/listas";

export const fetchList = createAsyncThunk(
    "lista/fetchList",
    async (description = "") => {
        const DEBUG_DELAY = false;
        const DEBUG_ERROR = false;

        if (DEBUG_DELAY) {
            await new Promise(resolve => setTimeout(resolve, 3000));
        }

        if (DEBUG_ERROR) {
            throw new Error("Simulação de erro forçada ao carregar as tarefas");
        }
        
        const search = description ? `&description=${description}` : "";
        const resp = await axios.get(`${URL}?sort=-createdAt${search}`);
        return resp.data;
    }
);

export const addListItem = createAsyncThunk(
    "lista/addListItem",
    async (description, { dispatch }) => {
        await axios.post(URL, { description });
        dispatch(fetchList());
    }
);

export const toggleListItem = createAsyncThunk(
    "lista/toggleListItem",
    async ({ id, done }, { dispatch }) => {
        await axios.put(`${URL}/${id}`, { done });
        dispatch(fetchList());
    }
);

export const removeListItem = createAsyncThunk(
    "lista/removeListaItem",
    async (id, { dispatch }) => {
        await axios.delete(`${URL}/${id}`);
        dispatch(fetchList());
    }
);

const listaSlice = createSlice({
    name: "lista",
    initialState: {
        list: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchList.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchList.fulfilled, (state, action) => {
                state.list = action.payload;
                state.loading = false;
            })
            .addCase(fetchList.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Erro ao carregar as tarefas";
            });
            
    }
});

export default listaSlice.reducer;