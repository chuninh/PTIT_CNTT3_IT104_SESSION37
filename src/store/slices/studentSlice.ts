// store/slices/studentSlice.ts
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { Student } from "../../features/students/types";

// GET all
export const getAllUser = createAsyncThunk("students/getAllUser", async () => {
  const response = await axios.get<Student[]>("http://localhost:8080/students");
  return response.data;
});

// ADD
export const addUser = createAsyncThunk("students/addUser", async (newUser: Student) => {
  const response = await axios.post<Student>("http://localhost:8080/students", newUser);
  return response.data;
});

// UPDATE
export const updateUser = createAsyncThunk("students/updateUser", async (user: Student) => {
  const response = await axios.put<Student>(`http://localhost:8080/students/${user.id}`, user);
  return response.data;
});

// DELETE
export const deleteUser = createAsyncThunk("students/deleteUser", async (id: string) => {
  await axios.delete(`http://localhost:8080/students/${id}`);
  return id;
});

interface StudentState {
  students: Student[];
}

const initialState: StudentState = {
  students: [],
};

const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllUser.fulfilled, (state, action) => {
        state.students = action.payload;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.students.push(action.payload);
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.students = state.students.map((s) =>
          s.id === action.payload.id ? action.payload : s
        );
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.students = state.students.filter((s) => s.id !== action.payload);
      });
  },
});

export default studentSlice.reducer;
