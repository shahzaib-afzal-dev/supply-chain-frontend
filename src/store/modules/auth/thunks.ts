import { createAsyncThunk } from '@reduxjs/toolkit'

// Simulated API call
const LoginApi = async (username: string, password: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === 'demo' && password === 'demo') {
        resolve('admin')
      } else {
        reject(new Error('Invalid credentials'))
      }
    }, 1000)
  })
}

export const loginAsync = createAsyncThunk(
  'auth/loginAsync',
  async ({ username, password }: { username: string; password: string }, thunkAPI) => {
    try {
      const user = await LoginApi(username, password)
      return user
    } catch (error: unknown) {
      let message = 'Unknown error';
      if (error instanceof Error) {
        message = error.message;
      }
      return thunkAPI.rejectWithValue(message);
    }
  }
)
