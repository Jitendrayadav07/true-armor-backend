'use strict';

const fs = require('fs');
const path = require('path');
const { Sequelize } = require('sequelize');
const sequelize = require('../config/sequelize');

(async () => {
	const queryInterface = sequelize.getQueryInterface();
	const migrationsDir = path.join(__dirname, 'migrations');
	const files = fs
		.readdirSync(migrationsDir)
		.filter((file) => file.endsWith('.js'))
		.sort();

	try {
		for (const file of files) {
			const migration = require(path.join(migrationsDir, file));
			try {
				await migration.up(queryInterface, Sequelize);
				console.log(`Migration applied: ${file}`);
			} catch (err) {
				// Skip duplicate column errors to be idempotent
				if (err?.original?.code === 'ER_DUP_FIELDNAME') {
					console.log(`Skipping duplicate field migration: ${file}`);
					continue;
				}
				throw err;
			}
		}
		process.exit(0);
	} catch (error) {
		console.error('Migration failed:', error);
		process.exit(1);
	} finally {
		await sequelize.close();
	}
})();

