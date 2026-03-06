// Mocked base44 client to remove dependency
let cartItems = [];

export const base44 = {
    auth: {
        me: async () => ({ id: '1', role: 'user', name: 'Test User' }),
        isAuthenticated: async () => true,
        logout: () => { },
        redirectToLogin: () => { }
    },
    entities: {
        Flute: {
            list: async () => []
        },
        CartItem: {
            list: async () => cartItems,
            create: async (item) => {
                const newItem = { ...item, id: Date.now().toString() };
                cartItems.push(newItem);
                return newItem;
            },
            update: async (id, data) => {
                const item = cartItems.find(i => i.id === id);
                if (item) Object.assign(item, data);
                return item;
            },
            delete: async (id) => {
                cartItems = cartItems.filter(i => i.id !== id);
                return true;
            }
        },
        TrialBooking: {
            create: async (data) => data
        },
        BlogPost: {
            filter: async () => []
        },
        Enrollment: {
            create: async (data) => data
        },
        Order: {
            create: async (data) => data
        }
    }
};
