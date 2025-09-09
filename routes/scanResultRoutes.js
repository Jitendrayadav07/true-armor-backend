const express = require("express");
const router = express.Router();
const scanResultValidation = require("../validations/scanResultValidation");
const scanResultController = require("../controllers/scanResultController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

/**
 * @swagger
 * /api/scan-result/create-scan-result:
 *   post:
 *     summary: Create a new scan result
 *     tags: [Scan Result]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - agentScanId
 *               - result
 *             properties:
 *               agentScanId:
 *                 type: integer
 *                 example: 1
 *                 description: ID of the agent scan
 *               result:
 *                 type: object
 *                 example: {"vulnerabilities": [], "status": "clean"}
 *                 description: Scan result data
 *     responses:
 *       201:
 *         description: Scan result created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/ScanResult'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post("/create-scan-result",
    JoiMiddleWare(scanResultValidation.createScanResult,'body'), 
    scanResultController.handleCreateScanResult);

module.exports = router;
