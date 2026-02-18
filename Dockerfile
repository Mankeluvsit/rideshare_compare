FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
COPY backend/package*.json ./backend/
COPY frontend/package*.json ./frontend/
RUN npm install
COPY . .
RUN npm run build
EXPOSE 4000 5173
CMD ["npm", "run", "dev"]
