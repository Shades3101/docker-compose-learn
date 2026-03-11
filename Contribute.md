## Manual installation
- Install nodejs Locally
- Clone the Repo
- Install Dependencies (npm install)
- start the DB Locally
    - `docker run -e POSTGRES_PASSWORD=mysecretpassword -d -p 5432:5432 postgres`
    - OR Go to the neon.tech and get a new DB
- Change the .env file and update your Database_Url
- `npx prisma migrate dev --name "name of the migration" `
- `npx prisma generate`
- `npm run build` 
- `npm run start` 

## Docker installation
- Install Docker
- Create a network - `docker network create user_project`
- start postgres
    - docker run --network user_project --name postgres -e POSTGRES_PASSWORD=mysecretpassword -d -p 5432:5432 postgres
- Build the image - `docker build --network=host -t user-project .`
- start the image - `docker run -e DATABASE_URL=postgresql://postgres:mysecretpassword@postgres:5432/postgres --network user_project -p 3000:3000 user-project`

## Docker Compose installation steps
- Install Docker 
- Run `docker compose up`