
FROM node:24.21.0-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

ARG API_BASE_URL
ARG AUTH_REFRESH_WINDOW_MS=300000

ENV VITE_API_BASE_URL=${API_BASE_URL}
ENV VITE_AUTH_REFRESH_WINDOW_MS=${AUTH_REFRESH_WINDOW_MS}

RUN npm run build


FROM nginx:alpine AS production

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
