import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'stamply_device_id';

/**
 * Retrieves the existing device ID or generates a new one.
 * This ID acts as the primary "identity" for the browser-based flow.
 */
export const getDeviceId = (): string => {
    let deviceId = localStorage.getItem(STORAGE_KEY);

    if (!deviceId) {
        deviceId = uuidv4();
        localStorage.setItem(STORAGE_KEY, deviceId);
    }

    return deviceId;
};

/**
 * Checks if a device ID already exists without creating one.
 */
export const hasDeviceId = (): boolean => {
    return !!localStorage.getItem(STORAGE_KEY);
};

/**
 * Clears the device identity (use carefully, mostly for debugging or explicit reset)
 */
export const clearDeviceIdentity = () => {
    localStorage.removeItem(STORAGE_KEY);
};
