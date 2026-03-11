FROM node:22-apline

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

ENV DATABASE_URL="postgresql://postgres:mysecretpassword@localhost:5432/postgres"

RUN npx prisma migrate dev --name "init_Schema"
RUN npx prisma generate
RUN npm run build

CMD [ "npm", "start" ]