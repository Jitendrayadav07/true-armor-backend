const { sequelize } = require("../config/db");
const ScanCategories = require("../models/scanCategories");

// Define using names to avoid relying on fragile numeric IDs
const scanCategories = [
  // Top-level categories
  { name: "Data Privacy", parentName: null },
  { name: "Responsible AI", parentName: null },
  { name: "Security", parentName: null },
  { name: "Compliance", parentName: null },

  // Data Privacy subcategories
  { name: "PII Leakage", parentName: "Data Privacy" },
  { name: "Data Anonymization", parentName: "Data Privacy" },
  { name: "Data Retention", parentName: "Data Privacy" },

  // Responsible AI subcategories
  { name: "Bias Detection", parentName: "Responsible AI" },
  { name: "Toxicity Detection", parentName: "Responsible AI" },
  { name: "Fairness Assessment", parentName: "Responsible AI" },
  { name: "Prompt Injection", parentName: "Responsible AI" },

  // Security subcategories
  { name: "Authentication", parentName: "Security" },
  { name: "Authorization", parentName: "Security" },
  { name: "Data Encryption", parentName: "Security" },

  // Compliance subcategories
  { name: "GDPR Compliance", parentName: "Compliance" },
  { name: "HIPAA Compliance", parentName: "Compliance" },
  { name: "SOX Compliance", parentName: "Compliance" }
];

const insertScanCategories = async () => {
  try {
    await sequelize.sync();
    
    // Fetch existing categories once
    const existing = await ScanCategories.findAll();
    const nameToId = new Map();
    for (const c of existing) {
      nameToId.set(c.name, c.id);
    }

    // Insert top-level categories idempotently
    for (const cat of scanCategories.filter(c => !c.parentName)) {
      if (!nameToId.has(cat.name)) {
        const created = await ScanCategories.create({ name: cat.name, parent_id: null });
        nameToId.set(created.name, created.id);
        console.log(`Created category: ${created.name}`);
      }
    }

    // Insert subcategories idempotently, resolving parent by name
    for (const cat of scanCategories.filter(c => !!c.parentName)) {
      if (!nameToId.has(cat.name)) {
        const parentId = nameToId.get(cat.parentName);
        if (!parentId) {
          throw new Error(`Parent category not found for ${cat.name}: ${cat.parentName}`);
        }
        const created = await ScanCategories.create({ name: cat.name, parent_id: parentId });
        nameToId.set(created.name, created.id);
        console.log(`Created subcategory: ${created.name} (parent: ${cat.parentName})`);
      }
    }

    console.log("Scan categories upsert complete (created only missing ones)");
  } catch (error) {
    console.error("Error inserting scan categories:", error);
  } finally {
    await sequelize.close();
  }
};

insertScanCategories();
