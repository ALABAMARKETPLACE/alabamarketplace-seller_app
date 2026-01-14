import NetInfo from '@react-native-community/netinfo';

export interface NetworkState {
    isConnected: boolean;
    type: string;
    isInternetReachable: boolean | null;
}

class NetworkService {
    private listeners: Set<(state: NetworkState) => void> = new Set();

    async isConnected(): Promise<boolean> {
        try {
            const state = await NetInfo.fetch();
            return state.isConnected === true && state.isInternetReachable === true;
        } catch (error) {
            console.error('❌ Error checking network:', error);
            return false;
        }
    }

    async getNetworkState(): Promise<NetworkState> {
        try {
            const state = await NetInfo.fetch();
            return {
                isConnected: state.isConnected === true,
                type: state.type,
                isInternetReachable: state.isInternetReachable === true,
            };
        } catch (error) {
            console.error('❌ Error getting network state:', error);
            return {
                isConnected: false,
                type: 'unknown',
                isInternetReachable: false,
            };
        }
    }

    subscribe(callback: (state: NetworkState) => void): () => void {
        this.listeners.add(callback);

        // Initial state
        this.getNetworkState().then(callback);

        // Subscribe to network changes
        const unsubscribe = NetInfo.addEventListener(state => {
            const networkState: NetworkState = {
                isConnected: state.isConnected === true,
                type: state.type,
                isInternetReachable: state.isInternetReachable === true,
            };

            this.listeners.forEach(listener => listener(networkState));
        });

        // Return unsubscribe function
        return () => {
            this.listeners.delete(callback);
            unsubscribe();
        };
    }
}

export default new NetworkService();

