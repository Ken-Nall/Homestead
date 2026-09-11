export interface Asset {
  id: string;
  propertyId: string;
  parentAssetId?: string;
  name: string;
  type: string;
  category?: string;
  manufacturer?: string;
  model?: string;
  serialNumber?: string;
  purchaseDate?: Date;
  installDate?: Date;
  expectedLife?: number;
  replacementCost?: number;
  health: number;
  condition?: string;
  criticality?: string;
  locationId?: string;
  photoIds?: string[];
  documentIds?: string[];
  projectIds?: string[];
  maintenanceIds?: string[];
  inventoryIds?: string[];
  historyIds?: string[];
  tagIds?: string[];
  notes?: string;
  status?: string;
  
  // Health calculation properties
  baseHealth: number;
  damagePoints: number;
  deferredMaintenancePoints: number;
  lastInspectionDate: Date | null;
  inspectionInterval: number; // in days
  expectedServiceLife: number; // in years
  installationDate: Date | null;
}

export const createAsset = (
  id: string,
  propertyId: string,
  name: string,
  type: string,
  baseHealth: number = 100,
  damagePoints: number = 0,
  deferredMaintenancePoints: number = 0,
  inspectionInterval: number = 365,
  expectedServiceLife: number = 25
): Asset => {
  return {
    id,
    propertyId,
    name,
    type,
    health: baseHealth,
    baseHealth,
    damagePoints,
    deferredMaintenancePoints,
    lastInspectionDate: null,
    inspectionInterval,
    expectedServiceLife,
    installationDate: null,
    
    // Initialize optional properties
    parentAssetId: undefined,
    category: undefined,
    manufacturer: undefined,
    model: undefined,
    serialNumber: undefined,
    purchaseDate: undefined,
    installDate: undefined,
    expectedLife: undefined,
    replacementCost: undefined,
    condition: undefined,
    criticality: undefined,
    locationId: undefined,
    photoIds: undefined,
    documentIds: undefined,
    projectIds: undefined,
    maintenanceIds: undefined,
    inventoryIds: undefined,
    historyIds: undefined,
    tagIds: undefined,
    notes: undefined,
    status: undefined
  };
};