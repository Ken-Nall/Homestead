import localforage from 'localforage';
// Configure IndexedDB
localforage.config({
    name: 'HomesteadDB',
    version: 1.0,
    storeName: 'homestead_store',
    description: 'Homestead application database'
});
// Initialize database
export async function initDB() {
    try {
        await localforage.ready();
        console.log('IndexedDB initialized successfully');
    }
    catch (err) {
        console.error('IndexedDB initialization failed:', err);
        throw err;
    }
}
// Export configured instance
export const db = localforage;
export default db;
