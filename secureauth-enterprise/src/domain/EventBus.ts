/**
 * Observer Pattern implementation for domain events.
 * Decouples the domain from the presentation layer.
 */

type Callback = (data?: any) => void;

export const EventBus = {
    listeners: {} as Record<string, Callback[]>,

    on(event: string, callback: Callback) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);
    },

    off(event: string, callback: Callback) {
        if (!this.listeners[event]) return;
        this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    },

    emit(event: string, data?: any) {
        if (this.listeners[event]) {
            this.listeners[event].forEach(cb => cb(data));
        }
    }
};
