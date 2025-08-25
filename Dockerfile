FROM node:18

WORKDIR /app

# Install Gemini CLI globally
RUN npm install -g @google/gemini-cli

# Copy files and install dependencies
COPY package*.json ./
RUN npm install
COPY . .

ENV PORT=3000
EXPOSE 3000

CMD ["node", "server.js"]