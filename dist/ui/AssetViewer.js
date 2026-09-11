import store from '../core/store';
import { AssetEditor } from './AssetEditor';
export class AssetViewer {
    container;
    editorContainer;
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            throw new Error(`Container element with id '${containerId}' not found`);
        }
        // Create a container for the editor
        this.editorContainer = document.createElement('div');
        this.editorContainer.id = 'asset-editor-container';
        this.container.appendChild(this.editorContainer);
        this.render();
        store.subscribe(this.render.bind(this));
    }
    render() {
        const assets = store.getState().assets || [];
        // Clear existing content but keep editor container
        const assetsList = document.createElement('div');
        assetsList.className = 'assets-list';
        assets.forEach((asset) => {
            const assetCard = document.createElement('div');
            assetCard.className = 'asset-card';
            assetCard.dataset.id = asset.id;
            assetCard.innerHTML = `
        <h3>${asset.name}</h3>
        <p>Type: ${asset.type}</p>
        <p>Health: ${asset.health}%</p>
        <p>Damage Points: ${asset.damagePoints}</p>
        <p>Deferred Maintenance: ${asset.deferredMaintenancePoints}</p>
        <button class="edit-asset-btn" data-id="${asset.id}">Edit</button>
      `;
            assetsList.appendChild(assetCard);
        });
        // Replace only the assets list, preserve editor container
        const existingList = this.container.querySelector('.assets-list');
        if (existingList) {
            existingList.replaceWith(assetsList);
        }
        else {
            this.container.insertBefore(assetsList, this.editorContainer);
        }
        this.setupEventListeners();
    }
    setupEventListeners() {
        const editButtons = this.container.querySelectorAll('.edit-asset-btn');
        editButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                const assetId = event.target.dataset.id;
                if (assetId) {
                    this.editorContainer.innerHTML = '';
                    new AssetEditor('asset-editor-container', assetId);
                }
            });
        });
    }
}
