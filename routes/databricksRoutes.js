const express = require("express");
const router = express.Router();
const databricksValidation = require("../validations/databricksValidation");
const databricksController = require("../controllers/dataBricksMetaDataController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

/**
 * @swagger
 * /api/databricks/create-databricks:
 *   post:
 *     summary: Create Databricks metadata configuration
 *     tags: [Databricks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - host
 *               - token
 *               - clusterId
 *             properties:
 *               host:
 *                 type: string
 *                 example: "https://your-workspace.cloud.databricks.com"
 *                 description: Databricks workspace host URL
 *               token:
 *                 type: string
 *                 example: "dapi..."
 *                 description: Databricks access token
 *               clusterId:
 *                 type: string
 *                 example: "1234-567890-abc123"
 *                 description: Databricks cluster ID
 *               modelName:
 *                 type: string
 *                 example: "databricks-dbrx-instruct"
 *                 description: Model name to use
 *     responses:
 *       201:
 *         description: Databricks metadata created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       description: Databricks metadata object
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post("/create-databricks",
    JoiMiddleWare(databricksValidation.createDatabricksSchema,'body'), 
    databricksController.handleCreateDatabricksMetadata);

module.exports = router;
