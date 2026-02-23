import path from 'path';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import * as OpenApiValidator from 'express-openapi-validator';



export const swaggerDocSetup =  (app: any) => {
    try {

        const apiSpec = path.join(__dirname, '../../swagger.yaml');
        const swaggerDocument = YAML.load(apiSpec);

        // Serve Swagger UI at the /api-docs endpoint
        app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

        app.use(
            OpenApiValidator.middleware({
                apiSpec: apiSpec,
                validateRequests: true, // Validate request bodies, parameters, and headers
                validateResponses: true, // Optional: Validate responses
            }),
        );
    } catch (error) {
        console.error('Swagger Doc connection Error: ', error)
        throw error;
    }
}

