import { Asset } from '../core/models/Asset';
import store from '../core/store';
import AssetRepository from '../data/repositories/AssetRepository';

export class AssetEditor {
  private container: HTMLElement;
  private asset: Asset;

  constructor(containerId: string, assetId: string) {
    this.container = document.getElementById(containerId) as HTMLElement;
    if (!this.container) {
      throw new Error(`Container element with id '${containerId}' not found`);
    }
    
    const asset = store.getState().assets.find((a: Asset) => a.id === assetId);
    if (!asset) {
      throw new Error(`Asset with id '${assetId}' not found`);
    }
    
    this.asset = asset;
    this.render();
  }

  private render() {
    this.container.innerHTML = `
      <div class="asset-editor">
        <h2>Edit Asset: ${this.asset.name}</h2>
        <form id="asset-edit-form">
          <div class="form-group">
            <label for="asset-name">Name</label>
            <input type="text" id="asset-name" value="${this.asset.name}" required>
          </div>
          
          <div class="form-group">
            <label for="asset-type">Type</label>
            <input type="text" id="asset-type" value="${this.asset.type}" required>
          </div>
          
          <div class="form-group">
            <label for="asset-baseHealth">Base Health</label>
            <input type="number" id="asset-baseHealth" value="${this.asset.baseHealth}" min="0" max="100" required>
          </div>
          
          <div class="form-group">
            <label for="asset-damagePoints">Damage Points</label>
            <input type="number" id="asset-damagePoints" value="${this.asset.damagePoints}" min="0" required>
          </div>
          
          <div class="form-group">
            <label for="asset-deferredMaintenance">Deferred Maintenance</label>
            <input type="number" id="asset-deferredMaintenance" value="${this.asset.deferredMaintenancePoints}" min="0" required>
          </div>
          
          <div class="form-group">
            <label for="asset-inspectionInterval">Inspection Interval (days)</label>
            <input type="number" id="asset-inspectionInterval" value="${this.asset.inspectionInterval}" min="1" required>
          </div>
          
          <div class="form-group">
            <label for="asset-expectedLife">Expected Service Life (years)</label>
            <input type="number" id="asset-expectedLife" value="${this.asset.expectedServiceLife}" min="1" required>
          </div>
          
          <button type="submit">Save Changes</button>
          <button type="button" id="cancel-edit">Cancel</button>
        </form>
      </div>
    `;
    
    this.setupEventListeners();
  }

  private setupEventListeners() {
    const form = document.getElementById('asset-edit-form') as HTMLFormElement;
    form.addEventListener('submit', this.handleSubmit.bind(this));
    
    const cancelBtn = document.getElementById('cancel-edit') as HTMLButtonElement;
    cancelBtn.addEventListener('click', () => {
      this.container.innerHTML = '';
    });
  }

  private async handleSubmit(event: Event) {
    event.preventDefault();
    
    const updatedAsset: Asset = {
      ...this.asset,
      name: (document.getElementById('asset-name') as HTMLInputElement).value,
      type: (document.getElementById('asset-type') as HTMLInputElement).value,
      baseHealth: parseInt((document.getElementById('asset-baseHealth') as HTMLInputElement).value),
      damagePoints: parseInt((document.getElementById('asset-damagePoints') as HTMLInputElement).value),
      deferredMaintenancePoints: parseInt((document.getElementById('asset-deferredMaintenance') as HTMLInputElement).value),
      inspectionInterval: parseInt((document.getElementById('asset-inspectionInterval') as HTMLInputElement).value),
      expectedServiceLife: parseInt((document.getElementById('asset-expectedLife') as HTMLInputElement).value),
      // updatedAt: new Date() // Removed since not in Asset model
    };
    
    try {
      await AssetRepository.update(updatedAsset);
      
      // Update store
      store.updateState({
      assets: store.getState().assets.map((a: Asset) => 
          a.id === updatedAsset.id ? updatedAsset : a
        )
      });
      
      this.container.innerHTML = '<p>Asset updated successfully!</p>';
      setTimeout(() => {
        this.container.innerHTML = '';
      }, 2000);
    } catch (error) {
      console.error('Failed to update asset:', error);
      this.container.innerHTML += '<p class="error">Failed to update asset. Please try again.</p>';
    }
  }
}