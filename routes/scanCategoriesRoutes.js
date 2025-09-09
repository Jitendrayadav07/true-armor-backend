const express = require("express");
const router = express.Router();
const scanCategoriesValidation = require("../validations/scanCategoriesValidation");
const scanCategoriesController = require("../controllers/scanCategoriesController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

/**
 * @swagger
 * /api/scan-cat/create-scan-cat:
 *   post:
 *     summary: Create a new scan category
 *     tags: [Scan Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Security Scan"
 *                 description: Name of the scan category
 *               description:
 *                 type: string
 *                 example: "Security vulnerability scanning"
 *                 description: Description of the scan category
 *     responses:
 *       201:
 *         description: Scan category created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/ScanCategory'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post("/create-scan-cat",
    JoiMiddleWare(scanCategoriesValidation.createScanCategoriesSchema,'body'), 
    scanCategoriesController.handleCreateScanCategory);

/**
 * @swagger
 * /api/scan-cat/get-scan-cat/{id}:
 *   get:
 *     summary: Get scan category by ID
 *     tags: [Scan Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Scan category ID
 *     responses:
 *       200:
 *         description: Scan category retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/ScanCategory'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get("/get-scan-cat/:id", scanCategoriesController.getScanCategoryById);

/**
 * @swagger
 * /api/scan-cat:
 *   get:
 *     summary: Get all scan categories
 *     tags: [Scan Categories]
 *     responses:
 *       200:
 *         description: Scan categories retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/ScanCategory'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get("/", scanCategoriesController.getScanCategories);

/**
 * @swagger
 * /api/scan-cat/update-scan-cat/{id}:
 *   put:
 *     summary: Update scan category by ID
 *     tags: [Scan Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Scan category ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Security Scan"
 *                 description: Updated name of the scan category
 *               description:
 *                 type: string
 *                 example: "Updated security vulnerability scanning"
 *                 description: Updated description of the scan category
 *     responses:
 *       200:
 *         description: Scan category updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         type: integer
 *                         example: 1
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.put("/update-scan-cat/:id",
    JoiMiddleWare(scanCategoriesValidation.updateScanCategoriesSchema,'body'), 
    scanCategoriesController.handleUpdateScanCategory);

/**
 * @swagger
 * /api/scan-cat/delete-scan-cat/{id}:
 *   delete:
 *     summary: Delete scan category by ID
 *     tags: [Scan Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Scan category ID
 *     responses:
 *       200:
 *         description: Scan category deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: integer
 *                       example: 1
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.delete("/delete-scan-cat/:id", scanCategoriesController.handleDeleteScanCategory);


module.exports = router;
