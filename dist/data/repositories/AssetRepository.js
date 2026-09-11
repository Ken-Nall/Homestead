import { db } from '../db';
export class AssetRepository {
    store = db;
    async create(asset) {
        try {
            // Validate asset structure
            if (!asset.id || typeof asset.id !== 'string') {
                throw new Error('Invalid asset ID');
            }
            await this.store.setItem(`asset_${asset.id}`, asset);
            return asset.id;
        }
        catch (error) {
            console.error('Failed to create asset:', error);
            // Handle error type properly
            if (error instanceof Error) {
                throw new Error('Asset creation failed: ' + error.message);
            }
            else {
                throw new Error('Asset creation failed due to an unknown error');
            }
        }
    }
    async get(id) {
        try {
            return await this.store.getItem(`asset_${id}`);
        }
        catch (error) {
            console.error('Failed to retrieve asset:', error);
            // Handle error type properly
            if (error instanceof Error) {
                throw new Error('Asset retrieval failed: ' + error.message);
            }
            else {
                throw new Error('Asset retrieval failed due to an unknown error');
            }
        }
    }
    async update(asset) {
        try {
            await this.store.setItem(`asset_${asset.id}`, asset);
        }
        catch (error) {
            console.error('Failed to update asset:', error);
            // Handle error type properly
            if (error instanceof Error) {
                throw new Error('Asset update failed: ' + error.message);
            }
            else {
                throw new Error('Asset update failed due to an unknown error');
            }
        }
    }
    async delete(id) {
        try {
            await this.store.removeItem(`asset_${id}`);
        }
        catch (error) {
            console.error('Failed to delete asset:', error);
            // Handle error type properly
            if (error instanceof Error) {
                throw new Error('Asset deletion failed: ' + error.message);
            }
            else {
                throw new Error('Asset deletion failed due to an unknown error');
            }
        }
    }
    async list() {
        try {
            const assets = [];
            await this.store.iterate((value, key) => {
                if (key.startsWith('asset_')) {
                    assets.push(value);
                }
            });
            return assets;
        }
        catch (error) {
            console.error('Failed to list assets:', error);
            // Handle error type properly
            if (error instanceof Error) {
                throw new Error('Asset listing failed: ' + error.message);
            }
            else {
                throw new Error('Asset listing failed due to an unknown error');
            }
        }
    }
}
export default new AssetRepository();
