// eslint-disable-next-line import/named
import axios, { AxiosInstance } from 'axios'

interface CustomAxiosConfig {
  accessToken?: string
}

class CustomAxios {
  private instance: AxiosInstance

  constructor(config?: CustomAxiosConfig) {
    this.instance = axios.create({
      baseURL: 'http://localhost:8000/api',
      withCredentials: true,
    })
    this.configure(config)
  }

  private configure(config?: CustomAxiosConfig) {
    this.instance.interceptors.request.use(
      (reqConfig) => {
        if (config?.accessToken) {
          reqConfig.headers = reqConfig.headers || {}
          reqConfig.headers.Authorization = `Bearer ${config.accessToken}`
        }
        return reqConfig
      },
      (error) => Promise.reject(error)
    )

    this.instance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response && error.response.status === 401) {
          // Handle unauthorized access, e.g., redirect to login
          console.error('Unauthorized access - redirecting to login')
        }
        return Promise.reject(error)
      }
    )
  }

  public getInstance() {
    return this.instance
  }
}

export const accessToken =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ijk4N2Y2YWU4IiwiZW1haWwiOiJtYW5od3VkYXlAZ21haWwuY29tIiwicGhvbmVOdW1iZXIiOm51bGwsIm5hbWUiOiJN4bqhbmggTmd1eeG7hW4iLCJqdGkiOiI5ODA1ZmJkOC01M2Q4LTQyN2ItYjE3Yi1kMjQwN2EwMGI4MGQiLCJhdmF0YXIiOiJodHRwczovL2xoMy5nb29nbGV1c2VyY29udGVudC5jb20vYS9BQ2c4b2NLb3Z3aWk3ZHJ3bFRqaVJhdVNGWk4zT3RKaWQ1S3FYX25la0tDTWNtd1dzeXdIb1E9czk2LWMiLCJyb2xlcyI6W3sicmVzb3VyY2VfdHlwZSI6bnVsbCwicmVzb3VyY2VfaWQiOm51bGwsInJvbGUiOiJVU0VSIn1dLCJpYXQiOjE3NTQ5MDcyNTgsImV4cCI6MTc1NDkxNDQ1OH0.bG7Ac7JEVi3BMCMrzXEuq-ojioD7w2HjlszR9Du8yAQ'

export default new CustomAxios({ accessToken }).getInstance()
