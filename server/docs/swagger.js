// docs/swagger.js
import swaggerJSDoc from "swagger-jsdoc";
import path from "path";

// Get absolute path to routes
const __dirname = path.resolve();

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Expense Tracker API",
      version: "1.0.0",
      description: "Swagger documentation for Expense Tracker"
    },
    servers: [{ url: "http://localhost:9000/api" }],
    tags: [
      {
        name: "Expenses",
        description: "Operations related to expenses"
      }
      // You can add more tags for other routers later, e.g., Category, Analytics, Budget
    ],
    security: [{ bearerAuth: [] }],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" }
      },
      schemas: {
        Expense: {
          type: "object",
          required: ["type", "amount", "category"],
          properties: {
            type: { type: "string", example: "Expense" },
            amount: { type: "number", example: 1000 },
            category: { type: "string", example: "Food" }
          }
        }
      },
      responses: {
        400: { description: "Bad request" },
        401: { description: "Unauthorized" },
        404: { description: "Not found" },
        500: { description: "Internal server error" }
      }
    }
  },
  // Use absolute path to routes folder
  apis: [path.join(__dirname, "routes/*.js")]
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

export default swaggerSpec;
