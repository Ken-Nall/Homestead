import store from '../core/store';
import AssetRepository from '../data/repositories/AssetRepository';
export class AssetEditor {
    container;
    asset;
    constructor(containerId, assetId) {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            throw new Error(`Container element with id '${containerId}' not found`);
        }
        const asset = store.getState().assets.find((a) => a.id === assetId);
        if (!asset) {
            throw new Error(`Asset with id '${assetId}' not found`);
        }
        this.asset = asset;
        this.render();
    }
    render() {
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
    setupEventListeners() {
        const form = document.getElementById('asset-edit-form');
        form.addEventListener('submit', this.handleSubmit.bind(this));
        const cancelBtn = document.getElementById('cancel-edit');
        cancelBtn.addEventListener('click', () => {
            this.container.innerHTML = '';
        });
    }
    async handleSubmit(event) {
        event.preventDefault();
        const updatedAsset = {
            ...this.asset,
            name: document.getElementById('asset-name').value,
            type: document.getElementById('asset-type').value,
            baseHealth: parseInt(document.getElementById('asset-baseHealth').value),
            damagePoints: parseInt(document.getElementById('asset-damagePoints').value),
            deferredMaintenancePoints: parseInt(document.getElementById('asset-deferredMaintenance').value),
            inspectionInterval: parseInt(document.getElementById('asset-inspectionInterval').value),
            expectedServiceLife: parseInt(document.getElementById('asset-expectedLife').value),
            // updatedAt: new Date() // Removed since not in Asset model
        };
        try {
            await AssetRepository.update(updatedAsset);
            // Update store
            store.updateState({
                assets: store.getState().assets.map((a) => a.id === updatedAsset.id ? updatedAsset : a)
            });
            this.container.innerHTML = '<p>Asset updated successfully!</p>';
            setTimeout(() => {
                this.container.innerHTML = '';
            }, 2000);
        }
        catch (error) {
            console.error('Failed to update asset:', error);
            this.container.innerHTML += '<p class="error">Failed to update asset. Please try again.</p>';
        }
    }
}
