import store from '../core/store';
import { Asset } from '../core/models/Asset';

export class AssetViewer {
  private container: HTMLElement;

  constructor(containerId: string) {
    const container = document.getElementById(containerId);
    if (!container) {
      throw new Error(`Container element with id '${containerId}' not found`);
    }
    this.container = container;

    // Subscribe to store updates
    store.subscribe(this.render.bind(this));
  }

  private render() {
    const state = store.getState();
    this.container.innerHTML = '';

    if (state.assets.length === 0) {
      this.container.innerHTML = '<p>No assets found</p>';
      return;
    }

state.assets.forEach((asset: Asset) => {
      const assetCard = document.createElement('div');
      assetCard.className = 'asset-card';
      assetCard.innerHTML = `
        <h3>${asset.name}</h3>
        <p><strong>Type:</strong> ${asset.type}</p>
        <p><strong>Health:</strong> ${asset.health}%</p>
        <p><strong>Property ID:</strong> ${asset.propertyId}</p>
      `;
      this.container.appendChild(assetCard);
    });
  }
}