FROM node:22-bookworm-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg chromium fonts-liberation && rm -rf /var/lib/apt/lists/*
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium
COPY package*.json ./
COPY apps/renderer/package.json apps/renderer/package.json
COPY apps/studio/package.json apps/studio/package.json
COPY packages packages
RUN npm install --workspace @lesson-video-studio/renderer
COPY . .
WORKDIR /app/apps/renderer
ENV NODE_ENV=production
EXPOSE 8080
CMD ["npm","run","serve"]
