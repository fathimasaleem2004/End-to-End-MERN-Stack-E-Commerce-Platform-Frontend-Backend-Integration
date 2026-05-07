import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/axiosInstance";

export const loginUser = createAsyncThunk(
  "auth/loginUser",

  async (userData, thunkAPI) => {

    try {

      const response = await API.post(
        "/auth/login",
        userData
      );

      console.log("LOGIN RESPONSE:");
      console.log(response.data);

      // SAVE TOKEN
      localStorage.setItem(
        "token",
        response.data.token
      );

      console.log(
        "TOKEN SAVED:",
        localStorage.getItem("token")
      );

      return response.data;

    } catch (error) {

      console.log(error);

      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
        "Login failed"
      );

    }
  }
);