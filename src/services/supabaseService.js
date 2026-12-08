import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { CATEGORIES, RESTAURANTS, PRODUCTS, INITIAL_ORDERS } from '../data/dummyData';

// 1. Fetch Categories
export const fetchCategoriesFromDb = async () => {
  if (!isSupabaseConfigured) return CATEGORIES;
  try {
    const { data, error } = await supabase.from('categories').select('*');
    if (error || !data || data.length === 0) return CATEGORIES;
    return data;
  } catch (err) {
    console.error('Categories fetch error:', err);
    return CATEGORIES;
  }
};

// 2. Fetch Restaurants
export const fetchRestaurantsFromDb = async () => {
  if (!isSupabaseConfigured) return RESTAURANTS;
  try {
    const { data, error } = await supabase.from('restaurants').select('*');
    if (error || !data || data.length === 0) return RESTAURANTS;
    
    return data.map(r => ({
      id: r.id,
      name: r.name,
      area: r.area,
      rating: Number(r.rating) || 5.0,
      reviewsCount: r.reviews_count || 0,
      deliveryTime: r.delivery_time,
      deliveryFee: r.delivery_fee,
      minOrder: r.min_order,
      category: r.category_id,
      image: r.image,
      isOpen: r.is_open,
      timing: r.timing,
      phone: r.phone,
      isPopular: r.is_popular,
      isSuspended: r.is_suspended,
    }));
  } catch (err) {
    console.error('Restaurants fetch error:', err);
    return RESTAURANTS;
  }
};

// 3. Fetch Products (Menu)
export const fetchProductsFromDb = async () => {
  if (!isSupabaseConfigured) return PRODUCTS;
  try {
    const { data, error } = await supabase.from('products').select('*');
    if (error || !data || data.length === 0) return PRODUCTS;

    return data.map(p => ({
      id: p.id,
      restaurantId: p.restaurant_id,
      restaurantName: p.restaurant_name,
      name: p.name,
      category: p.category,
      price: p.price,
      description: p.description,
      image: p.image,
      isPopular: p.is_popular,
      isAvailable: p.is_available,
      isVeg: p.is_veg,
    }));
  } catch (err) {
    console.error('Products fetch error:', err);
    return PRODUCTS;
  }
};

// 4. Fetch All Orders (With Order Items) from Supabase
export const fetchOrdersFromDb = async () => {
  if (!isSupabaseConfigured) return INITIAL_ORDERS;
  try {
    const { data: dbOrders, error: orderErr } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .order('ordered_at', { ascending: false });

    if (orderErr || !dbOrders || dbOrders.length === 0) return INITIAL_ORDERS;

    return dbOrders.map(o => ({
      id: o.id,
      restaurantId: o.restaurant_id,
      restaurantName: o.restaurant_name,
      status: o.status,
      subtotal: o.subtotal,
      deliveryFee: o.delivery_fee,
      totalAmount: o.total_amount,
      paymentMethod: o.payment_method,
      deliveryAddress: o.delivery_address,
      customerName: o.customer_name,
      customerPhone: o.customer_phone,
      assignedRider: o.assigned_rider,
      orderedAt: new Date(o.ordered_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: (o.order_items || []).map(item => ({
        id: item.product_id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        instructions: item.instructions || ''
      }))
    }));
  } catch (err) {
    console.error('Fetch orders error:', err);
    return INITIAL_ORDERS;
  }
};

// 5. Create Real Order in Supabase (Transactions: orders + order_items)
export const createRealOrderInDb = async (newOrder) => {
  if (!isSupabaseConfigured) return { success: true, order: newOrder };

  try {
    // A. Insert Master Order Record
    const { error: orderError } = await supabase.from('orders').insert([{
      id: newOrder.id,
      restaurant_id: newOrder.restaurantId,
      restaurant_name: newOrder.restaurantName,
      status: newOrder.status,
      subtotal: newOrder.subtotal,
      delivery_fee: newOrder.deliveryFee,
      total_amount: newOrder.totalAmount,
      payment_method: newOrder.paymentMethod,
      delivery_address: newOrder.deliveryAddress,
      customer_name: newOrder.customerName,
      customer_phone: newOrder.customerPhone,
      assigned_rider: newOrder.assignedRider,
    }]);

    if (orderError) {
      console.error('Database order creation error:', orderError);
      return { success: false, error: orderError };
    }

    // B. Insert Order Items Records
    if (newOrder.items && newOrder.items.length > 0) {
      const orderItemsRows = newOrder.items.map(item => ({
        order_id: newOrder.id,
        product_id: item.id || null,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        instructions: item.instructions || null
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItemsRows);
      if (itemsError) console.error('Order items insert error:', itemsError);
    }

    return { success: true, order: newOrder };
  } catch (err) {
    console.error('Order transaction error:', err);
    return { success: false, error: err };
  }
};

// 6. Update Order Status in Supabase (For Restaurant & Rider)
export const updateOrderStatusInDb = async (orderId, newStatus, assignedRider = null) => {
  if (!isSupabaseConfigured) return { success: true };

  try {
    const updatePayload = { status: newStatus };
    if (assignedRider) updatePayload.assigned_rider = assignedRider;

    const { error } = await supabase
      .from('orders')
      .update(updatePayload)
      .eq('id', orderId);

    if (error) {
      console.error('Update order status error:', error);
      return { success: false, error };
    }

    return { success: true };
  } catch (err) {
    console.error('Update status exception:', err);
    return { success: false, error: err };
  }
};