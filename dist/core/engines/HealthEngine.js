/**
 * Health calculation engine based on Homestead documentation
 * Implements the health calculation algorithm described in docs/architecture/04_ALGORITHMS.md
 */
export class HealthEngine {
    /**
     * Calculate current health for an asset
     * @param asset The asset to calculate health for
     * @returns Calculated health percentage (0-100)
     */
    static calculateAssetHealth(asset) {
        // Base health starts at the asset's base health value
        let health = asset.baseHealth;
        // Apply damage points
        health -= asset.damagePoints;
        // Apply deferred maintenance points
        health -= asset.deferredMaintenancePoints;
        // Apply inspection overdue penalty
        if (asset.lastInspectionDate) {
            const daysSinceInspection = Math.floor((Date.now() - asset.lastInspectionDate.getTime()) / (1000 * 60 * 60 * 24));
            if (daysSinceInspection > asset.inspectionInterval) {
                const overdueDays = daysSinceInspection - asset.inspectionInterval;
                // Penalize 0.1% per day overdue
                health -= Math.min(overdueDays * 0.1, 10); // Max 10% penalty
            }
        }
        else {
            // If never inspected, apply a flat penalty
            health -= 5;
        }
        // Apply age-based decay if installation date is known
        if (asset.installationDate && asset.expectedServiceLife > 0) {
            const ageInYears = Math.floor((Date.now() - asset.installationDate.getTime()) / (1000 * 60 * 60 * 24 * 365));
            if (ageInYears > asset.expectedServiceLife / 2) {
                // Apply decay after reaching half of expected service life
                const decayRate = 1; // 1% per year after midpoint
                const decayYears = Math.max(0, ageInYears - asset.expectedServiceLife / 2);
                health -= decayYears * decayRate;
            }
        }
        // Clamp health between 0 and 100
        return Math.max(0, Math.min(100, Math.round(health)));
    }
    /**
     * Calculate overall property health
     * @param assets Array of assets in the property
     * @returns Weighted average health of all assets
     */
    static calculatePropertyHealth(assets) {
        if (assets.length === 0)
            return 0;
        // Define weights based on asset type
        const typeWeights = {
            'Foundation': 1.0,
            'Roof': 0.9,
            'Electrical': 0.9,
            'HVAC': 0.9,
            'Plumbing': 0.8,
            'Structural': 0.8,
            'Exterior': 0.7,
            'Interior': 0.5,
            'Appliance': 0.4,
            'Landscaping': 0.3,
            'Decorative': 0.1
        };
        let totalWeight = 0;
        let weightedSum = 0;
        for (const asset of assets) {
            const weight = typeWeights[asset.type] || 0.5;
            const assetHealth = this.calculateAssetHealth(asset);
            totalWeight += weight;
            weightedSum += assetHealth * weight;
        }
        return Math.round(weightedSum / totalWeight);
    }
}
