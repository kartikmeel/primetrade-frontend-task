import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

// The complete API Documentation Structure
const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Primetrade Backend API',
    version: '1.0.0',
    description: 'API documentation for the Primetrade Developer Task',
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  security: [{ bearerAuth: [] }],
  paths: {
    '/api/auth/register': {
      post: {
        summary: 'Register a new user',
        tags: ['Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string' },
                  password: { type: 'string' },
                  role: { type: 'string', example: 'USER' },
                },
              },
            },
          },
        },
        responses: { 201: { description: 'User registered' } },
      },
    },
    '/api/auth/login': {
      post: {
        summary: 'Log in and get JWT token',
        tags: ['Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string' },
                  password: { type: 'string' },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'Successful login' } },
      },
    },
    '/api/tasks': {
      get: {
        summary: 'Get all tasks (Role-based)',
        tags: ['Tasks'],
        responses: { 200: { description: 'List of tasks' } },
      },
      post: {
        summary: 'Create a new task',
        tags: ['Tasks'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: { 201: { description: 'Task created' } },
      },
    },
  },
};

export const setupSwagger = (app: Express) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  console.log('📄 Swagger Docs available at http://localhost:5000/api-docs');
};