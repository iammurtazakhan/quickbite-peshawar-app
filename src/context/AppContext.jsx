import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  CATEGORIES, 
  PROMO_BANNERS, 
  RESTAURANTS, 
  PRODUCTS, 
  PESHAWAR_LOCATIONS, 
  INITIAL_ORDERS 
} from '../data/dummyData';
import { 
  fetchCategoriesFromDb, 
  fetchRestaurantsFromDb, 
  fetchProductsFromDb,
  fetchOrdersFromDb,
  createRealOrderInDb,
  updateOrderStatusInDb 
} from '../services/supabaseService';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AppContext = createContext();

const INITIAL_STAFF = [
  { id: 'rider-1', restaurantId: 'rest-1', name: 'Kamran Ali', phone: '0312-9876543', bikeNo: 'PSH-4122', status: 'Available' },
  { id: 'rider-2', restaurantId: 'rest-1', name: 'Zubair Khan', phone: '0345-1234567', bikeNo: 'PSH-8821', status: 'Available' },
  { id: 'rider-3', restaurantId: 'rest-2', name: 'Shahid Afridi', phone: '0300-5544332', bikeNo: 'PSH-1190', status: 'Available' },
];

const INITIAL_APPLICATIONS = [
  {
    id: 'app-1',
    name: 'Charsi Tikka Saddar',
    area: 'Saddar Cantt, Peshawar',
    phone: '+92 91 5289900',
    ownerName: 'Niaz Muhammad',
    category: 'cat-bbq',
    appliedAt: 'Today, 02:30 PM',
    status: 'Pending',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&auto=format&fit=crop&q=80',
    deliveryFee: 100,
    minOrder: 400,
  }
];

export const AppProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState('customer');
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('cat-all');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [ownerRestaurantId, setOwnerRestaurantId] = useState('rest-1');

  // Database Data States
  const [categoriesList, setCategoriesList] = useState(CATEGORIES);
  const [restaurantsList, setRestaurantsList] = useState(RESTAURANTS);
  const [productsList, setProductsList] = useState(PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [restaurantStaff, setRestaurantStaff] = useState(INITIAL_STAFF);
  const [pendingApplications, setPendingApplications] = useState(INITIAL_APPLICATIONS);
  const [promoBannersList, setPromoBannersList] = useState(PROMO_BANNERS);

  const [commissionRate, setCommissionRate] = useState(10);
  const [isDbConnected, setIsDbConnected] = useState(isSupabaseConfigured);

  // Load Real Data & Orders from Supabase on App Mount
  useEffect(() => {
    async function loadInitialData() {
      if (isSupabaseConfigured) {
        try {
          const [dbCats, dbRests, dbProds, dbOrders] = await Promise.all([
            fetchCategoriesFromDb(),
            fetchRestaurantsFromDb(),
            fetchProductsFromDb(),
            fetchOrdersFromDb(),
          ]);

          if (dbCats && dbCats.length > 0) setCategoriesList(dbCats);
          if (dbRests && dbRests.length > 0) setRestaurantsList(dbRests);
          if (dbProds && dbProds.length > 0) setProductsList(dbProds);
          if (dbOrders && dbOrders.length > 0) setOrders(dbOrders);
          setIsDbConnected(true);
        } catch (e) {
          console.warn('Supabase fetch error, fallback active:', e);
        }
      }
    }
    loadInitialData();

    // Supabase Realtime Subscription for Orders
    let channel;
    if (isSupabaseConfigured) {
      channel = supabase
        .channel('public:orders')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, (payload) => {
          if (payload.eventType === 'INSERT') {
            const newDbOrder = payload.new;
            setOrders(prev => {
              if (prev.some(o => o.id === newDbOrder.id)) return prev;
              return [{
                id: newDbOrder.id,
                restaurantId: newDbOrder.restaurant_id,
                restaurantName: newDbOrder.restaurant_name,
                status: newDbOrder.status,
                subtotal: newDbOrder.subtotal,
                deliveryFee: newDbOrder.delivery_fee,
                totalAmount: newDbOrder.total_amount,
                paymentMethod: newDbOrder.payment_method,
                deliveryAddress: newDbOrder.delivery_address,
                customerName: newDbOrder.customer_name,
                customerPhone: newDbOrder.customer_phone,
                assignedRider: newDbOrder.assigned_rider,
                orderedAt: 'Just Now',
                items: []
              }, ...prev];
            });
          } else if (payload.eventType === 'UPDATE') {
            const updated = payload.new;
            setOrders(prev => prev.map(o => o.id === updated.id ? { 
              ...o, 
              status: updated.status, 
              assignedRider: updated.assigned_rider || o.assignedRider 
            } : o));
            
            setTrackingOrder(current => {
              if (current && current.id === updated.id) {
                return { ...current, status: updated.status, assignedRider: updated.assigned_rider || current.assignedRider };
              }
              return current;
            });
          }
        })
        .subscribe();
    }

    return () => {
      if (channel) supabase.removeChannel(channel);
    };
  }, []);

  // Customer Auth
  const [user, setUser] = useState({
    isLoggedIn: true,
    phone: '03251875391',
    name: 'Murtaza Khan',
    email: 'murtaza@quickbite.pk',
  });

  const [currentAddress, setCurrentAddress] = useState(PESHAWAR_LOCATIONS[0].name);
  const [favorites, setFavorites] = useState(['rest-1', 'prod-5']);

  const [cartRestaurant, setCartRestaurant] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const sendOtp = () => ({ success: true, simulatedOtp: '1234' });
  const verifyOtp = (phone, otp) => {
    if (otp === '1234') {
      setUser({ isLoggedIn: true, phone, name: 'Murtaza Khan', email: 'murtaza@quickbite.pk' });
      return { success: true };
    }
    return { success: false, message: 'Invalid OTP. Use 1234.' };
  };
  const logout = () => {
    setUser({ isLoggedIn: false, phone: '', name: 'Guest Customer', email: '' });
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  const addToCart = (product, quantity = 1, instructions = '') => {
    if (cartRestaurant && cartRestaurant.id !== product.restaurantId) {
      const confirmChange = window.confirm(
        `Aapka cart pehle se "${cartRestaurant.name}" se bana hua hai.\n\nKya aap purana cart clear kar ke "${product.restaurantName}" se naya order shuru karna chahte hain?`
      );
      if (!confirmChange) return false;
      
      const rest = restaurantsList.find(r => r.id === product.restaurantId);
      setCartRestaurant({ 
        id: product.restaurantId, 
        name: product.restaurantName,
        deliveryFee: rest?.deliveryFee || 100,
        minOrder: rest?.minOrder || 300,
      });
      setCartItems([{ ...product, quantity, instructions }]);
      return true;
    }

    if (!cartRestaurant) {
      const foundRest = restaurantsList.find(r => r.id === product.restaurantId);
      setCartRestaurant({ 
        id: product.restaurantId, 
        name: product.restaurantName,
        deliveryFee: foundRest?.deliveryFee || 100,
        minOrder: foundRest?.minOrder || 300,
      });
    }

    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity, instructions: instructions || item.instructions } 
            : item
        );
      }
      return [...prev, { ...product, quantity, instructions }];
    });
    return true;
  };

  const updateCartQuantity = (productId, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCartItems([]);
    setCartRestaurant(null);
  };

  useEffect(() => {
    if (cartItems.length === 0) setCartRestaurant(null);
  }, [cartItems]);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = cartRestaurant ? cartRestaurant.deliveryFee : 0;
  const grandTotal = subtotal > 0 ? subtotal + deliveryFee : 0;
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // REAL SUPABASE CLOUD ORDER PLACEMENT
  const placeOrder = async (deliveryNotes = '') => {
    if (cartItems.length === 0 || !cartRestaurant) return null;

    const newOrder = {
      id: `QB-${Math.floor(1000 + Math.random() * 9000)}`,
      restaurantId: cartRestaurant.id,
      restaurantName: cartRestaurant.name,
      status: 'Order Placed',
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        instructions: item.instructions || ''
      })),
      subtotal,
      deliveryFee,
      totalAmount: grandTotal,
      paymentMethod: 'Cash on Delivery (COD)',
      deliveryAddress: deliveryNotes || currentAddress,
      orderedAt: 'Just Now',
      customerName: user.name,
      customerPhone: user.phone,
      assignedRider: null,
    };

    // Optimistically update local state & show tracking
    setOrders(prev => [newOrder, ...prev]);
    setTrackingOrder(newOrder);
    clearCart();

    // Save to real PostgreSQL tables on Supabase cloud!
    await createRealOrderInDb(newOrder);

    return newOrder;
  };

  // Update Status in Supabase Database
  const updateRestaurantOrderStatus = async (orderId, newStatus, assignedRiderName = null) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const updated = { 
          ...o, 
          status: newStatus,
          assignedRider: assignedRiderName || o.assignedRider 
        };
        if (trackingOrder && trackingOrder.id === orderId) {
          setTrackingOrder(updated);
        }
        return updated;
      }
      return o;
    }));

    // Sync status change directly to Supabase
    await updateOrderStatusInDb(orderId, newStatus, assignedRiderName);
  };

  const toggleFoodAvailability = (productId) => {
    setProductsList(prev => prev.map(p => {
      if (p.id === productId) {
        return { ...p, isAvailable: p.isAvailable !== undefined ? !p.isAvailable : false };
      }
      return p;
    }));
  };

  const addNewProductToMenu = (newProductData) => {
    const createdProduct = {
      id: `prod-${Date.now()}`,
      restaurantId: ownerRestaurantId,
      restaurantName: restaurantsList.find(r => r.id === ownerRestaurantId)?.name || 'My Restaurant',
      isPopular: false,
      isAvailable: true,
      ...newProductData,
    };
    setProductsList(prev => [createdProduct, ...prev]);
    return createdProduct;
  };

  const updateRestaurantSettings = (restId, updatedData) => {
    setRestaurantsList(prev => prev.map(r => r.id === restId ? { ...r, ...updatedData } : r));
  };

  const approveRestaurant = (appId) => {
    const app = pendingApplications.find(a => a.id === appId);
    if (!app) return;

    const newRestaurant = {
      id: `rest-${Date.now()}`,
      name: app.name,
      area: app.area,
      rating: 5.0,
      reviewsCount: 1,
      deliveryTime: '25-35 mins',
      deliveryFee: app.deliveryFee || 100,
      minOrder: app.minOrder || 400,
      category: app.category,
      image: app.image,
      isOpen: true,
      timing: '12:00 PM - 12:00 AM',
      phone: app.phone,
      isPopular: false,
    };

    setRestaurantsList(prev => [newRestaurant, ...prev]);
    setPendingApplications(prev => prev.filter(a => a.id !== appId));
    alert(`"${app.name}" ko approve kar diya gaya hai!`);
  };

  const rejectRestaurant = (appId) => {
    setPendingApplications(prev => prev.filter(a => a.id !== appId));
  };

  const toggleRestaurantSuspension = (restId) => {
    setRestaurantsList(prev => prev.map(r => r.id === restId ? { ...r, isSuspended: !r.isSuspended } : r));
  };

  const platformTotalGMV = orders
    .filter(o => o.status !== 'Rejected' && o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const platformCommissionRevenue = Math.round((platformTotalGMV * commissionRate) / 100);

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        ownerRestaurantId,
        setOwnerRestaurantId,
        categories: categoriesList,
        promoBanners: promoBannersList,
        restaurants: restaurantsList,
        products: productsList,
        locations: PESHAWAR_LOCATIONS,
        restaurantStaff,
        pendingApplications,
        commissionRate,
        setCommissionRate,
        platformTotalGMV,
        platformCommissionRevenue,
        approveRestaurant,
        rejectRestaurant,
        toggleRestaurantSuspension,
        isDbConnected,
        activeTab,
        setActiveTab,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        selectedRestaurant,
        setSelectedRestaurant,
        selectedProduct,
        setSelectedProduct,
        trackingOrder,
        setTrackingOrder,
        user,
        sendOtp,
        verifyOtp,
        logout,
        currentAddress,
        setCurrentAddress,
        favorites,
        toggleFavorite,
        cartRestaurant,
        cartItems,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount: totalCartCount,
        subtotal,
        deliveryFee,
        grandTotal,
        placeOrder,
        orders,
        updateRestaurantOrderStatus,
        toggleFoodAvailability,
        addNewProductToMenu,
        updateRestaurantSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};