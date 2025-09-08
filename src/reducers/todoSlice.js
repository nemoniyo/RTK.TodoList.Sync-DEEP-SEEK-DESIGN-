import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    data: [
        { id: 1, name: "Nemon", status: true, description: "Lololololo" },
        { id: 2, name: "Ali", status: false, description: "Lololololo" },
        { id: 3, name: "Said", status: true, description: "Lololololo" },
    ],
    selectedUser: null,  
    editUser: null        
}

const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        deleteUser: (state, { payload }) => {
            state.data = state.data.filter((e) => e.id !== payload)
        },
        addUser: (state, { payload }) => {
            state.data.push(payload)
        },
        editUser: (state, { payload }) => {
            state.data = state.data.map((u) =>
                u.id === payload.id ? { ...u, ...payload } : u
            )
            state.editUser = null
        },
        toggleStatus: (state, { payload }) => {
            state.data = state.data.map((u) =>
                u.id === payload ? { ...u, status: !u.status } : u
            )
        },
        setInfo: (state, { payload }) => {
            state.selectedUser = state.data.find((u) => u.id === payload) || null
        },
        clearInfo: (state) => {
            state.selectedUser = null
        },
        setEditUser: (state, { payload }) => {
            state.editUser = payload
        },
        clearEdit: (state) => {
            state.editUser = null
        },
    },
})

export const {
    deleteUser,
    addUser,
    editUser,
    toggleStatus,
    setInfo,
    clearInfo,
    setEditUser,
    clearEdit
} = counterSlice.actions

export default counterSlice.reducer
