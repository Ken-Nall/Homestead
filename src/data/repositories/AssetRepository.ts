import { db } from '../db';
import { Asset } from '../../core/models/Asset';

export class AssetRepository {
  private readonly store = db;

  async create(asset: Asset): Promise<string> {
    try {
      // Validate asset structure
      if (!asset.id || typeof asset.id !== 'string') {
        throw new Error('Invalid asset ID');
      }
      
      await this.store.setItem(`asset_${asset.id}`, asset);
      return asset.id;
    } catch (error) {
      console.error('Failed to create asset:', error);
      
      // Handle error type properly
      if (error instanceof Error) {
        throw new Error('Asset creation failed: ' + error.message);
      } else {
        throw new Error('Asset creation failed due to an unknown error');
      }
    }
  }

  async get(id: string): Promise<Asset | null> {
    try {
      return await this.store.getItem<Asset>(`asset_${id}`);
    } catch (error) {
      console.error('Failed to retrieve asset:', error);
      
      // Handle error type properly
      if (error instanceof Error) {
        throw new Error('Asset retrieval failed: ' + error.message);
      } else {
        throw new Error('Asset retrieval failed due to an unknown error');
      }
    }
  }

  async update(asset: Asset): Promise<void> {
    try {
      await this.store.setItem(`asset_${asset.id}`, asset);
    } catch (error) {
      console.error('Failed to update asset:', error);
      
      // Handle error type properly
      if (error instanceof Error) {
        throw new Error('Asset update failed: ' + error.message);
      } else {
        throw new Error('Asset update failed due to an unknown error');
      }
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.store.removeItem(`asset_${id}`);
    } catch (error) {
      console.error('Failed to delete asset:', error);
      
      // Handle error type properly
      if (error instanceof Error) {
        throw new Error('Asset deletion failed: ' + error.message);
      } else {
        throw new Error('Asset deletion failed due to an unknown error');
      }
    }
  }

  async list(): Promise<Asset[]> {
    try {
      const assets: Asset[] = [];
      await this.store.iterate((value: unknown, key: string) => {
        if (key.startsWith('asset_')) {
          assets.push(value as Asset);
        }
      });
      return assets;
    } catch (error) {
      console.error('Failed to list assets:', error);
      
      // Handle error type properly
      if (error instanceof Error) {
        throw new Error('Asset listing failed: ' + error.message);
      } else {
        throw new Error('Asset listing failed due to an unknown error');
      }
    }
  }
}

export default new AssetRepository();
