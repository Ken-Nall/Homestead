import { initDB } from './data/db';
import AssetRepository from './data/repositories/AssetRepository';
import { Asset } from './core/models/Asset';
import store from './core/store';
import { AssetViewer } from './ui/AssetViewer';

async function main() {
  try {
    // Initialize database
    await initDB();
    console.log('Database initialized');

    // Create sample asset
    const sampleAsset: Asset = {
      id: 'asset-1',
      propertyId: 'property-1',
      name: 'Main House',
      type: 'Building',
      health: 85,
    };

    // Store asset
    await AssetRepository.create(sampleAsset);
    console.log('Asset created:', sampleAsset);

    // Retrieve asset
    const retrievedAsset = await AssetRepository.get('asset-1');
    console.log('Retrieved asset:', retrievedAsset);

    // Update store
    store.updateState({ assets: [sampleAsset] });
    console.log('Store updated:', store.getState());
  } catch (error) {
    console.error('Application startup failed:', error);
  }
}

// Start application
main();

// Initialize UI
new AssetViewer('assets-container');
