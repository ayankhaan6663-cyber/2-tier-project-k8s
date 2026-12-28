FROM node:22-alpine
WORKDIR /app
COPY server.js .
RUN mkdir /data && chown node:node /data
ENV DATA_DIR=/data
USER node
EXPOSE 3000
CMD ["node", "server.js"]
