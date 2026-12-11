import axios from 'axios';
import { triggerSwal } from '../functions/swal';
import { demoAdapter } from '../mocks/demoAdapter';

const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';
const url = import.meta.env.VITE_API_URL || 'http://localhost/';

const api = axios.create({
  baseURL: url,
  ...(isDemoMode ? { adapter: demoAdapter } : {}),
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

// Add a response interceptor
api.interceptors.response.use(
  function ({ data: success, data }) {
    if (!success) {
      if (typeof data.message == 'string') {
        triggerSwal({
  icon: "error",
  html: `
    <div class="flex flex-col items-center text-center gap-4 p-4">
      <h2 class="font-bold uppercase text-pri-900 text-2xl">
        Ocorreu um erro
      </h2>

      <p class="text-pri-700">
        ${data.message}
      </p>
    </div>
  `,
});


        return Promise.reject(data.message);
      }

      if (typeof data == 'object') {
        let message = '';

        for (const propriedade in data) {
          if (Array.isArray(data[propriedade])) {
            // Verifica se a propriedade é um array
            for (const string of data[propriedade]) {
              message += string + '\n'; // Adiciona a string e uma quebra de linha
            }
          }
        }

        triggerSwal(message, '', 'error');

        return Promise.reject(message);
      }
        triggerSwal({
  icon: "error",
  html: `
    <div class="flex flex-col items-center text-center gap-4 p-4">
      <h2 class="font-bold uppercase text-pri-900 text-2xl">
        Ocorreu um erro
      </h2>

   
    </div>
  `,
});
    }

    return data.data;
  },
  function (error) {
    if (error.response.status === 401) {
      localStorage.removeItem("token");
      window.location.href = '/login/';

      return Promise.reject('Acesso negado');
    }
    if (error.response.data.data != null) {
      const data = error.response.data.data;

      if (typeof data.message == 'string') {
        if (data.message == 'Acesso negado.') {
          window.location.href = '/login/';

          return Promise.reject(data.message);
        }

      
         triggerSwal({
  icon: "error",
  html: `
    <div class="flex flex-col items-center text-center gap-4 p-4">
      <h2 class="font-bold uppercase text-pri-900 text-2xl">
        Ocorreu um erro
      </h2>

      <p class="text-pri-700">
        ${data.message}
      </p>
    </div>
  `,
});
        

        return Promise.reject(data.message);
      }

      if (typeof data == 'object') {
        let message = '';

        for (const propriedade in data) {
          if (Array.isArray(data[propriedade])) {
            // Verifica se a propriedade é um array
            for (const string of data[propriedade]) {
              message += string + '\n'; // Adiciona a string e uma quebra de linha
            }
          }
        }

       
         triggerSwal({
  icon: "error",
  html: `
    <div class="flex flex-col items-center text-center gap-4 p-4">
      <h2 class="font-bold uppercase text-pri-900 text-2xl">
        Ocorreu um erro
      </h2>

      <p class="text-pri-700">
        ${message}
      </p>
    </div>
  `,
});

        return Promise.reject(message);
      }
    }
           triggerSwal({
  icon: "error",
  html: `
    <div class="flex flex-col items-center text-center gap-4 p-4">
      <h2 class="font-bold uppercase text-pri-900 text-2xl">
        Ocorreu um erro
      </h2>

    ${message}
    </div>
  `,
});

    return Promise.reject(error);
  }
);

export default api;
