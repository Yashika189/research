FROM public.ecr.aws/docker/library/node:22.11-alpine 
ARG node_env
ARG aws_secrets
ARG aws_default_region
ENV NODE_ENV=$node_env
ENV AWS_SECRETS=$aws_secrets
ENV AWS_DEFAULT_REGION=$aws_default_region
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci
RUN npm install -g typescript@5.7.2
RUN npm install -g ts-node@10.9.2
RUN npm install -g @nestjs/cli
COPY . .
RUN chown -R node:node /usr/src/app
USER node
RUN npm run build
EXPOSE 3005
CMD NODE_ENV="$NODE_ENV" node dist/main.js
#