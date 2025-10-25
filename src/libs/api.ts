import axios from "axios";
import { GetServerSidePropsContext } from "next";

export const createApi = (ctx?: GetServerSidePropsContext) => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (ctx?.req?.headers?.cookie) {
    headers.cookie = ctx.req.headers.cookie;
  }

  const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
    headers,
  });

  api.interceptors.response.use(
    (response) => {
      // se deu tudo certo, só retorna a resposta
      return response;
    },
    (error) => {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;

        if (error.status === 500) {
          return Promise.reject({
            status: error.status,
            error: "Server Error",
          });
        }
      }

      // e depois propagar pra ser capturado no .catch
      return Promise.reject(error);
    }
  );

  return api;
};
