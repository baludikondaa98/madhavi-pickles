import React, { useState } from 'react';

// Store Configurations
const STORE_CONFIG = {
  storeName: "Madhavi Pickles",
  upiId: "9182840913@ybl", // Official Store UPI ID (PhonePe / GPay)
  phone: "9182840913",
  email: "madhavihomeflavors@gmail.com",
  instagram: "MadhaviPickles_Official",
  location: "Uppal, Hyderabad, Telangana"
};

// Official Madhavi Pickles Catalog from Menu Card
const PRODUCTS = [
  // --- NON-VEG PICKLES ---
  {
    id: 1,
    name: "Chicken Pickle (Bone-in)",
    category: "non-veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/chicken with bone.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
    desc: "Authentic Andhra-style bone-in chicken pickle crafted with cold-pressed oil and roasted aromatic spices.",
    prices: { "250 gms": 299, "500 gms": 599, "1000 gms": 1150 }
  },
  {
    id: 2,
    name: "Chicken Pickle (Boneless)",
    category: "non-veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/chicken-boneless.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80",
    desc: "Juicy, succulent boneless chicken bites slow-cooked in traditional fiery home-ground masala.",
    prices: { "250 gms": 329, "500 gms": 650, "1000 gms": 1300 }
  },
  {
    id: 3,
    name: "Gongura Chicken Pickle",
    category: "non-veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/gongura chicken.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
    desc: "Tangy fresh Gongura (sorrel leaves) blended with tender chicken for the ultimate Andhra delicacy.",
    prices: { "250 gms": 350, "500 gms": 699, "1000 gms": 1360 }
  },
  {
    id: 4,
    name: "Mutton Pickle (With Bone)",
    category: "non-veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/mutton with bone.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    desc: "Tender bone-in mutton pieces slow-cooked and steeped in rich, deeply flavored heritage spices.",
    prices: { "250 gms": 470, "500 gms": 999, "1000 gms": 1879 }
  },
  {
    id: 5,
    name: "Mutton Pickle (Boneless)",
    category: "non-veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/mutton boneless.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80",
    desc: "Prime cuts of boneless mutton fried to perfection and marinated in rich homemade masala.",
    prices: { "250 gms": 570, "500 gms": 1099, "1000 gms": 2199 }
  },
  {
    id: 6,
    name: "Prawns Pickle",
    category: "non-veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/prawns.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    desc: "Fresh coastal prawns crisp-fried and seasoned with garlic, ginger, and pungent red chili masala.",
    prices: { "250 gms": 500, "500 gms": 999, "1000 gms": 2099 }
  },

  // --- VEG PICKLES ---
  {
    id: 7,
    name: "Gongura Pickle",
    category: "veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/gongura.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80",
    desc: "Authentic Andhra Gongura leaves roasted with garlic, fenugreek, and pure cold-pressed oil.",
    prices: { "250 gms": 200, "500 gms": 400, "1000 gms": 800 }
  },
  {
    id: 8,
    name: "Tomato Pickle",
    category: "veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/tomato.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80",
    desc: "Ripe farm tomatoes sun-cooked with tangy tamarind, mustard seeds, and garlic.",
    prices: { "250 gms": 179, "500 gms": 379, "1000 gms": 750 }
  },
  {
    id: 9,
    name: "Bitter Gourd (Kakarakaya)",
    category: "veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/kakarakaya.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    desc: "Crispy fried bitter gourd chunks balanced with tangy, spicy flavors to create a healthy gourmet treat.",
    prices: { "250 gms": 170, "500 gms": 379, "1000 gms": 750 }
  },
  {
    id: 10,
    name: "Amla Pickle (Usirikaya)",
    category: "veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/usiri.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80",
    desc: "Whole Vitamin C-rich wild amla infused with mustard powder, turmeric, and pure groundnut oil.",
    prices: { "250 gms": 200, "500 gms": 400, "1000 gms": 750 }
  },
  {
    id: 11,
    name: "Mango Pickle (Avakaya)",
    category: "veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/mango.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    desc: "Traditional sun-dried raw mango cubes marinated in pungent mustard powder and Guntur red chili.",
    prices: { "250 gms": 150, "500 gms": 350, "1000 gms": 700 }
  },
  {
    id: 12,
    name: "Lemon Pickle (Nimmakaya)",
    category: "veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/lemon.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
    desc: "Fresh, juicy yellow country lemons cured naturally with rock salt, turmeric, and fenugreek seeds.",
    prices: { "250 gms": 170, "500 gms": 379, "1000 gms": 750 }
  },
  {
    id: 13,
    name: "Red Chilli Pickle (Pandu Mirapakaya)",
    category: "veg",
    localImage: encodeURI(process.env.PUBLIC_URL + "/images/redchilli.jpeg"),
    fallbackImage: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=600&q=80",
    desc: "Handpicked fiery ripe red chilis pounded with garlic and tamarind for an unmistakable kick.",
    prices: { "250 gms": 170, "500 gms": 379, "1000 gms": 750 }
  }
];

const WEIGHT_OPTIONS = ["250 gms", "500 gms", "1000 gms"];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWeights, setSelectedWeights] = useState({});
  const [cart, setCart] = useState({});
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMenuCardOpen, setIsMenuCardOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // 'UPI' or 'COD'
  const [showQrCode, setShowQrCode] = useState(true);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [upiRef, setUpiRef] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Mandatory Customer Details Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    landmark: '',
    pincode: ''
  });

  const [formError, setFormError] = useState('');
  const [latestOrder, setLatestOrder] = useState(null);

  // Helper: Get weight selection for a product
  const getSelectedWeight = (productId) => selectedWeights[productId] || "500 gms";

  const handleWeightChange = (productId, weight) => {
    setSelectedWeights(prev => ({ ...prev, [productId]: weight }));
  };

  // Cart Handlers (Keyed by `${productId}_${weight}`)
  const updateQuantity = (productId, weight, delta) => {
    const itemKey = `${productId}_${weight}`;
    setCart(prev => {
      const current = prev[itemKey] || 0;
      const updated = current + delta;
      if (updated <= 0) {
        const copy = { ...prev };
        delete copy[itemKey];
        return copy;
      }
      return { ...prev, [itemKey]: updated };
    });
  };

  // Cart summary calculations
  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  const subtotal = Object.entries(cart).reduce((sum, [key, qty]) => {
    const [idStr, weight] = key.split('_');
    const product = PRODUCTS.find(p => p.id === parseInt(idStr));
    const price = product?.prices[weight] || 0;
    return sum + price * qty;
  }, 0);

  const deliveryFee = subtotal === 0 ? 0 : subtotal > 999 ? 0 : 50;
  const grandTotal = subtotal + deliveryFee;

  // Dynamic UPI payment URL & QR Code URL
  const upiPaymentUrl = `upi://pay?pa=${STORE_CONFIG.upiId}&pn=${encodeURIComponent(STORE_CONFIG.storeName)}&am=${grandTotal}&cu=INR&tn=${encodeURIComponent('MadhaviPickles-Order')}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(upiPaymentUrl)}`;

  // Form Change Handler
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFormError('');
  };

  // Copy Store UPI ID to clipboard
  const handleCopyUpi = () => {
    navigator.clipboard.writeText(STORE_CONFIG.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  // Confirm Order Handler
  const handleConfirmOrder = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.location.trim() || !formData.landmark.trim() || !formData.pincode.trim()) {
      setFormError('Please fill in all mandatory delivery details before confirming your order.');
      return;
    }

    if (formData.phone.trim().length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }

    setIsProcessing(true);
    setFormError('');

    // Simulate instant secure payment confirmation
    setTimeout(() => {
      const generatedOrderId = 'MP-' + Math.floor(100000 + Math.random() * 900000);
      const generatedPaymentId = paymentMethod === 'UPI'
        ? (upiRef.trim() ? upiRef.trim().toUpperCase() : 'UPI-' + Math.floor(1000000000 + Math.random() * 9000000000))
        : 'COD-PAY-ON-DELIVERY';

      const orderDetails = {
        orderId: generatedOrderId,
        paymentId: generatedPaymentId,
        paymentMethod: paymentMethod === 'UPI' ? 'UPI Payment (GPay / PhonePe / QR)' : 'Cash on Delivery (COD)',
        paymentStatus: paymentMethod === 'UPI' ? 'Payment Confirmed' : 'To be collected upon delivery',
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' at ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
        items: { ...cart },
        customer: { ...formData },
        subtotal,
        deliveryFee,
        grandTotal
      };

      setLatestOrder(orderDetails);
      setIsProcessing(false);
      setIsCheckoutOpen(false);
      setCart({});
      setUpiRef('');
    }, 600);
  };

  // Send Order to WhatsApp
  const handleSendOrderToWhatsApp = (order) => {
    let message = `*Order Confirmation - Madhavi Pickles* 🫙%0A`;
    message += `*Order ID:* ${order.orderId}%0A`;
    message += `*Payment ID:* ${order.paymentId}%0A`;
    message += `*Payment Method:* ${order.paymentMethod}%0A`;
    message += `*Date:* ${order.date}%0A%0A`;
    message += `*Customer Details:*%0A`;
    message += `• Name: ${order.customer.name}%0A`;
    message += `• Phone: ${order.customer.phone}%0A`;
    message += `• Address: ${order.customer.location}, Near: ${order.customer.landmark} - ${order.customer.pincode}%0A%0A`;
    message += `*Items Ordered:*%0A`;
    Object.entries(order.items).forEach(([key, qty]) => {
      const [idStr, weight] = key.split('_');
      const product = PRODUCTS.find(p => p.id === parseInt(idStr));
      const price = product?.prices[weight] || 0;
      message += `• ${product.name} (${weight}) x ${qty} = ₹${price * qty}%0A`;
    });
    message += `%0A*Subtotal:* ₹${order.subtotal}%0A`;
    message += `*Delivery Fee:* ${order.deliveryFee === 0 ? 'FREE' : '₹' + order.deliveryFee}%0A`;
    message += `*Grand Total:* ₹${order.grandTotal}%0A%0A`;
    message += `Thank you for choosing Madhavi Pickles! 🙏`;

    window.open(`https://wa.me/91${STORE_CONFIG.phone}?text=${message}`, '_blank');
  };

  // WhatsApp Order Generator from Cart
  const handleWhatsAppOrder = () => {
    if (totalItems === 0) return;
    let message = `*Namaste Madhavi Pickles!* 🙏%0A%0AI would like to place an order:%0A`;
    Object.entries(cart).forEach(([key, qty]) => {
      const [idStr, weight] = key.split('_');
      const product = PRODUCTS.find(p => p.id === parseInt(idStr));
      const price = product?.prices[weight] || 0;
      message += `• ${product.name} (${weight}) x ${qty} = ₹${price * qty}%0A`;
    });
    message += `%0A*Subtotal:* ₹${subtotal}`;
    message += `%0A*Delivery Fee:* ${deliveryFee === 0 ? 'FREE' : '₹' + deliveryFee}`;
    message += `%0A*Grand Total:* ₹${grandTotal}%0A%0APlease confirm my order!`;

    window.open(`https://wa.me/91${STORE_CONFIG.phone}?text=${message}`, '_blank');
  };

  // Filtered Products
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={styles.container}>
      {/* Google Fonts & Global Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Plus Jakarta Sans', sans-serif; }
        body { background-color: #FFFDF9; color: #1C1917; }
        @media print {
          body * { visibility: hidden !important; }
          #order-receipt, #order-receipt * { visibility: visible !important; }
          #order-receipt { position: absolute !important; left: 0 !important; top: 0 !important; width: 100% !important; max-width: 100% !important; box-shadow: none !important; border: none !important; }
        }
      `}</style>

      {/* Top Announcement Bar */}
      <div style={styles.topBar}>
        <span>🌟 Free Delivery on orders above ₹999 | 📞 Call & WhatsApp: <strong>+91 {STORE_CONFIG.phone}</strong> | 📍 Uppal, Hyderabad</span>
      </div>

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logoArea}>
            <span style={styles.logoIcon}>🫙</span>
            <div>
              <h1 style={styles.brandTitle}>Madhavi Pickles</h1>
              <p style={styles.brandSub}>Authentic Homemade Flavors, Handcrafted in India</p>
            </div>
          </div>

          <div style={styles.headerActions}>
            <button style={styles.menuCardBtn} onClick={() => setIsMenuCardOpen(true)}>
              📜 View Price Menu
            </button>
            <button
              style={styles.cartButton}
              onClick={() => { if (totalItems > 0) setIsCheckoutOpen(true); }}
            >
              🛒 Cart ({totalItems}) {subtotal > 0 && `• ₹${subtotal}`}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <span style={styles.heroBadge}>✨ 100% Homemade • Pure Groundnut Oil • Sun-Dried • Zero Preservatives</span>
          <h2 style={styles.heroHeading}>Handcrafted Homemade Pickles & Spices</h2>
          <p style={styles.heroText}>
            Prepared with traditional secret family recipes using freshly ground spices, premium cuts, and sun-ripened ingredients. Taste the real homemade love!
          </p>

          <div style={styles.heroCtaRow}>
            <button
              style={styles.heroOrderBtn}
              onClick={() => {
                const el = document.getElementById('pickle-menu');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              🛒 Order Fresh Pickles
            </button>
            <button
              style={styles.heroMenuBtn}
              onClick={() => setIsMenuCardOpen(true)}
            >
              📜 View Price Menu
            </button>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section style={styles.filterSection} id="pickle-menu">
        <div style={styles.filterContent}>
          <div style={styles.categoryTabs}>
            <button
              style={{ ...styles.tabBtn, ...(selectedCategory === 'all' ? styles.tabBtnActive : {}) }}
              onClick={() => setSelectedCategory('all')}
            >
              All Pickles ({PRODUCTS.length})
            </button>
            <button
              style={{ ...styles.tabBtn, ...(selectedCategory === 'non-veg' ? styles.tabBtnActive : {}) }}
              onClick={() => setSelectedCategory('non-veg')}
            >
              🍗 Non-Veg ({PRODUCTS.filter(p => p.category === 'non-veg').length})
            </button>
            <button
              style={{ ...styles.tabBtn, ...(selectedCategory === 'veg' ? styles.tabBtnActive : {}) }}
              onClick={() => setSelectedCategory('veg')}
            >
              🥗 Pure Veg ({PRODUCTS.filter(p => p.category === 'veg').length})
            </button>
          </div>

          <div style={styles.searchBox}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Search pickles (e.g., Mutton, Mango, Gongura)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <main style={styles.main}>
        <div style={styles.grid}>
          {filteredProducts.map(product => {
            const currentWeight = getSelectedWeight(product.id);
            const currentPrice = product.prices[currentWeight];
            const itemKey = `${product.id}_${currentWeight}`;
            const qty = cart[itemKey] || 0;

            return (
              <div key={product.id} style={styles.card}>
                <div style={styles.imageWrapper}>
                  <img
                    src={product.localImage}
                    alt={product.name}
                    style={styles.cardImage}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = product.fallbackImage;
                    }}
                  />
                  <span style={product.category === 'non-veg' ? styles.badgeNonVeg : styles.badgeVeg}>
                    {product.category === 'non-veg' ? '🍗 Non-Veg' : '🌱 Pure Veg'}
                  </span>
                </div>

                <div style={styles.cardBody}>
                  <h4 style={styles.productName}>{product.name}</h4>
                  <p style={styles.productDesc}>{product.desc}</p>

                  {/* Weight Variant Selector */}
                  <div style={styles.weightSelector}>
                    <span style={styles.weightLabel}>Pack Size:</span>
                    <div style={styles.weightPills}>
                      {WEIGHT_OPTIONS.map(weight => {
                        const isSelected = currentWeight === weight;
                        return (
                          <button
                            key={weight}
                            type="button"
                            onClick={() => handleWeightChange(product.id, weight)}
                            style={{
                              ...styles.weightPill,
                              ...(isSelected ? styles.weightPillActive : {})
                            }}
                          >
                            {weight}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Card Footer with Price and Add to Cart */}
                  <div style={styles.cardFooter}>
                    <div style={styles.priceContainer}>
                      <span style={styles.priceSymbol}>₹</span>
                      <span style={styles.priceTag}>{currentPrice}</span>
                      <span style={styles.forWeight}>/ {currentWeight}</span>
                    </div>

                    {qty === 0 ? (
                      <button
                        style={styles.addButton}
                        onClick={() => updateQuantity(product.id, currentWeight, 1)}
                      >
                        + Add to Cart
                      </button>
                    ) : (
                      <div style={styles.qtyControls}>
                        <button
                          style={styles.qtyBtn}
                          onClick={() => updateQuantity(product.id, currentWeight, -1)}
                        >
                          -
                        </button>
                        <span style={styles.qtyText}>{qty}</span>
                        <button
                          style={styles.qtyBtn}
                          onClick={() => updateQuantity(product.id, currentWeight, 1)}
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Floating Cart Bar for Mobile */}
      {totalItems > 0 && (
        <div style={styles.floatingCartBar}>
          <div>
            <strong>{totalItems} Item{totalItems > 1 ? 's' : ''}</strong> | Total: <strong>₹{subtotal}</strong>
          </div>
          <button style={styles.floatingViewBtn} onClick={() => setIsCheckoutOpen(true)}>
            View Cart & Checkout →
          </button>
        </div>
      )}

      {/* Menu Card Modal */}
      {isMenuCardOpen && (
        <div style={styles.modalOverlay} onClick={() => setIsMenuCardOpen(false)}>
          <div style={styles.menuModalContent} onClick={e => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Madhavi Pickles - Official Price List</h3>
              <button style={styles.closeBtn} onClick={() => setIsMenuCardOpen(false)}>✕</button>
            </div>
            <div style={styles.menuModalBody}>
              <img
                src="/images/menu-card.jpg"
                alt="Madhavi Pickles Menu Card"
                style={styles.menuModalImg}
              />
            </div>
          </div>
        </div>
      )}

      {/* Checkout / Order Modal */}
      {isCheckoutOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Order Summary & Checkout</h3>
              <button style={styles.closeBtn} onClick={() => setIsCheckoutOpen(false)}>✕</button>
            </div>

            {/* Cart Items List */}
            <div style={styles.cartReviewList}>
              <h4 style={styles.formSubHeading}>🧺 Selected Pickles</h4>
              {Object.entries(cart).map(([key, qty]) => {
                const [idStr, weight] = key.split('_');
                const product = PRODUCTS.find(p => p.id === parseInt(idStr));
                const price = product?.prices[weight] || 0;
                return (
                  <div key={key} style={styles.cartReviewItem}>
                    <div>
                      <strong style={{ color: '#1C1917' }}>{product?.name}</strong>
                      <div style={{ fontSize: '12px', color: '#78716C' }}>Pack: {weight} • ₹{price} each</div>
                    </div>
                    <div style={styles.cartReviewQty}>
                      <button style={styles.miniQtyBtn} onClick={() => updateQuantity(product.id, weight, -1)}>-</button>
                      <span style={{ fontWeight: 600 }}>{qty}</span>
                      <button style={styles.miniQtyBtn} onClick={() => updateQuantity(product.id, weight, 1)}>+</button>
                      <span style={{ fontWeight: 700, minWidth: '60px', textAlign: 'right' }}>₹{price * qty}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order on WhatsApp Direct Button */}
            <button type="button" onClick={handleWhatsAppOrder} style={styles.whatsappDirectBtn}>
              💬 Fast Order via WhatsApp (+91 {STORE_CONFIG.phone})
            </button>

            <div style={styles.divider}><span>OR PLACE WEBSITE ORDER</span></div>

            <form onSubmit={handleConfirmOrder} style={styles.form}>
              {/* Delivery Information Section */}
              <div style={styles.formSection}>
                <h4 style={styles.formSubHeading}>📍 Delivery Information (Required)</h4>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    style={styles.input}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="10-digit mobile number"
                    style={styles.input}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Complete Delivery Address *</label>
                  <textarea
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="House / Flat No., Apartment, Street, Locality"
                    style={{ ...styles.input, height: '70px', resize: 'none' }}
                  />
                </div>

                <div style={styles.rowGrid}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Nearby Landmark *</label>
                    <input
                      type="text"
                      name="landmark"
                      value={formData.landmark}
                      onChange={handleInputChange}
                      placeholder="e.g. Near Metro / Temple"
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Pincode *</label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      placeholder="6-digit pincode"
                      style={styles.input}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div style={styles.formSection}>
                <h4 style={styles.formSubHeading}>💳 Payment Method</h4>
                <div style={styles.paymentOptions}>
                  <label style={{ ...styles.radioCard, borderColor: paymentMethod === 'UPI' ? '#B45309' : '#E7E5E4' }}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'UPI'}
                      onChange={() => setPaymentMethod('UPI')}
                    />
                    <span style={styles.radioText}>Pay via UPI (GPay / PhonePe / Paytm / QR)</span>
                  </label>
                  <label style={{ ...styles.radioCard, borderColor: paymentMethod === 'COD' ? '#B45309' : '#E7E5E4' }}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'COD'}
                      onChange={() => setPaymentMethod('COD')}
                    />
                    <span style={styles.radioText}>Cash on Delivery (COD)</span>
                  </label>
                </div>

                {/* --- UPI PAYMENT DETAILS & DYNAMIC QR --- */}
                {paymentMethod === 'UPI' && (
                  <div style={styles.upiContainerBox}>
                    <div style={styles.upiAmountHeader}>
                      <span style={styles.upiPayableLabel}>Payable Bill Amount:</span>
                      <span style={styles.upiPayableAmount}>₹{grandTotal}</span>
                    </div>

                    <div style={styles.upiCard}>
                      <div style={styles.upiIdRow}>
                        <div>
                          <div style={styles.upiLabel}>Official Store UPI ID:</div>
                          <strong style={styles.upiVal}>{STORE_CONFIG.upiId}</strong>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyUpi}
                          style={copiedUpi ? styles.copyBtnSuccess : styles.copyBtn}
                        >
                          {copiedUpi ? '✓ Copied!' : '📋 Copy UPI ID'}
                        </button>
                      </div>
                      <div style={styles.upiAppsNote}>
                        Accepts Google Pay, PhonePe, Paytm, BHIM, CRED & Net Banking
                      </div>
                    </div>

                    {/* QR Code Accordion / Viewer */}
                    <div style={styles.qrSection}>
                      <button
                        type="button"
                        onClick={() => setShowQrCode(!showQrCode)}
                        style={styles.qrToggleBtn}
                      >
                        {showQrCode ? '✕ Hide QR Code' : '📱 Generate / Show Dynamic QR Code (₹' + grandTotal + ')'}
                      </button>

                      {showQrCode && (
                        <div style={styles.qrCard}>
                          <div style={styles.qrTitle}>Scan to Pay Exact Amount (₹{grandTotal})</div>
                          <img
                            src={qrCodeUrl}
                            alt={`UPI QR Code for ₹${grandTotal}`}
                            style={styles.qrImg}
                          />
                          <p style={styles.qrDesc}>
                            Scan with PhonePe, Google Pay, Paytm, or any UPI app
                          </p>
                          <a
                            href={upiPaymentUrl}
                            style={styles.mobileDirectPayBtn}
                          >
                            📲 Open UPI App on Mobile (₹{grandTotal})
                          </a>
                        </div>
                      )}
                    </div>

                    <div style={styles.inputGroup}>
                      <label style={styles.label}>
                        Transaction Ref / UTR No. <span style={{ color: '#78716C', fontWeight: 400 }}>(Optional - if already paid)</span>
                      </label>
                      <input
                        type="text"
                        value={upiRef}
                        onChange={(e) => setUpiRef(e.target.value)}
                        placeholder="e.g. 12-digit UTR from GPay / PhonePe"
                        style={styles.input}
                      />
                    </div>
                  </div>
                )}

                {/* --- CASH ON DELIVERY (COD) DETAILS --- */}
                {paymentMethod === 'COD' && (
                  <div style={styles.codBox}>
                    <div style={styles.codIcon}>💵</div>
                    <div style={styles.codContent}>
                      <strong style={styles.codTitle}>Cash on Delivery Selected</strong>
                      <p style={styles.codDesc}>
                        Keep <strong>₹{grandTotal}</strong> ready in cash or pay via UPI QR to the delivery executive upon arrival at your doorstep.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Order Calculation */}
              <div style={styles.summaryBox}>
                <div style={styles.summaryRow}><span>Subtotal:</span><span>₹{subtotal}</span></div>
                <div style={styles.summaryRow}>
                  <span>Delivery Charge:</span>
                  <span>{deliveryFee === 0 ? <strong style={{ color: '#15803D' }}>FREE</strong> : `₹${deliveryFee}`}</span>
                </div>
                {deliveryFee > 0 && (
                  <p style={{ fontSize: '11px', color: '#B45309', margin: 0 }}>Add ₹{1000 - subtotal} more for FREE Delivery!</p>
                )}
                <div style={{ ...styles.summaryRow, fontWeight: 'bold', borderTop: '1px solid #E7E5E4', paddingTop: '8px', marginTop: '4px', fontSize: '16px' }}>
                  <span>Grand Total:</span><span style={{ color: '#B45309' }}>₹{grandTotal}</span>
                </div>
              </div>

              {formError && <p style={styles.errorText}>{formError}</p>}

              <button
                type="submit"
                style={styles.confirmBtn}
                disabled={isProcessing}
              >
                {isProcessing
                  ? '⏳ Confirming Order...'
                  : paymentMethod === 'UPI'
                    ? `💳 Pay to Confirm Order (₹${grandTotal})`
                    : `🚚 Confirm COD Order (₹${grandTotal})`}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- ORDER CONFIRMATION RECEIPT SCREEN --- */}
      {latestOrder && (
        <div style={styles.popupOverlay} onClick={() => setLatestOrder(null)}>
          <div style={styles.receiptModalContent} onClick={e => e.stopPropagation()} id="order-receipt">
            {/* Success Header */}
            <div style={styles.receiptHeader}>
              <div style={styles.successBadge}>✓</div>
              <h3 style={styles.receiptTitle}>Your Order was Successfully Placed!</h3>
              <p style={styles.receiptSub}>Thank you, <strong>{latestOrder.customer.name}</strong>! Your homemade pickle order is confirmed.</p>
            </div>

            {/* Order Highlights Grid */}
            <div style={styles.receiptMetaGrid}>
              <div style={styles.receiptMetaCard}>
                <span style={styles.metaLabel}>Order ID</span>
                <strong style={styles.metaValueHighlight}>{latestOrder.orderId}</strong>
              </div>
              <div style={styles.receiptMetaCard}>
                <span style={styles.metaLabel}>Payment ID</span>
                <strong style={styles.metaValue}>{latestOrder.paymentId}</strong>
              </div>
              <div style={styles.receiptMetaCard}>
                <span style={styles.metaLabel}>Payment Mode</span>
                <span style={latestOrder.paymentMethod.includes('UPI') ? styles.statusBadgePaid : styles.statusBadgeCod}>
                  {latestOrder.paymentMethod.includes('UPI') ? 'UPI (Confirmed)' : 'Cash on Delivery'}
                </span>
              </div>
              <div style={styles.receiptMetaCard}>
                <span style={styles.metaLabel}>Date & Time</span>
                <span style={styles.metaValue}>{latestOrder.date}</span>
              </div>
            </div>

            {/* Customer & Delivery Address */}
            <div style={styles.receiptSection}>
              <h4 style={styles.receiptSectionTitle}>📍 Delivery Details</h4>
              <div style={styles.receiptAddressBox}>
                <p><strong>{latestOrder.customer.name}</strong> ({latestOrder.customer.phone})</p>
                <p>{latestOrder.customer.location}</p>
                <p>Landmark: {latestOrder.customer.landmark} • Pincode: {latestOrder.customer.pincode}</p>
              </div>
            </div>

            {/* Itemized Order Details */}
            <div style={styles.receiptSection}>
              <h4 style={styles.receiptSectionTitle}>🧺 Ordered Pickles</h4>
              <div style={styles.receiptItemsList}>
                {Object.entries(latestOrder.items).map(([key, qty]) => {
                  const [idStr, weight] = key.split('_');
                  const product = PRODUCTS.find(p => p.id === parseInt(idStr));
                  const price = product?.prices[weight] || 0;
                  return (
                    <div key={key} style={styles.receiptItemRow}>
                      <div>
                        <strong style={{ color: '#1C1917' }}>{product?.name}</strong>
                        <span style={styles.receiptItemSub}> ({weight}) x {qty}</span>
                      </div>
                      <strong style={{ color: '#291104' }}>₹{price * qty}</strong>
                    </div>
                  );
                })}
              </div>

              {/* Totals */}
              <div style={styles.receiptTotalBox}>
                <div style={styles.receiptTotalRow}>
                  <span>Subtotal:</span>
                  <span>₹{latestOrder.subtotal}</span>
                </div>
                <div style={styles.receiptTotalRow}>
                  <span>Delivery Fee:</span>
                  <span>{latestOrder.deliveryFee === 0 ? 'FREE' : `₹${latestOrder.deliveryFee}`}</span>
                </div>
                <div style={styles.receiptGrandTotalRow}>
                  <span>Total Amount:</span>
                  <span style={{ color: '#B45309' }}>₹{latestOrder.grandTotal}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={styles.receiptActions}>
              <button
                type="button"
                onClick={() => handleSendOrderToWhatsApp(latestOrder)}
                style={styles.receiptWhatsappBtn}
              >
                💬 Send Confirmation to WhatsApp (+91 {STORE_CONFIG.phone})
              </button>
              <div style={styles.receiptBtnRow}>
                <button
                  type="button"
                  onClick={() => window.print()}
                  style={styles.receiptPrintBtn}
                >
                  🖨️ Print / Save Receipt
                </button>
                <button
                  type="button"
                  onClick={() => setLatestOrder(null)}
                  style={styles.receiptCloseBtn}
                >
                  🛍️ Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerCol}>
            <h4 style={styles.footerBrand}>🫙 Madhavi Pickles</h4>
            <p style={styles.footerTagline}>"Authentic Homemade Flavors, Handcrafted in India"</p>
            <p style={styles.footerDesc}>
              Preserving traditional Andhra flavors with love, hygiene, and the highest grade ingredients.
            </p>
          </div>

          <div style={styles.footerCol}>
            <h5 style={styles.footerHeading}>Contact Us</h5>
            <p style={styles.footerItem}>📞 <strong>Phone:</strong> <a href={`tel:${STORE_CONFIG.phone}`} style={styles.link}>{STORE_CONFIG.phone}</a></p>
            <p style={styles.footerItem}>✉️ <strong>Email:</strong> <a href={`mailto:${STORE_CONFIG.email}`} style={styles.link}>{STORE_CONFIG.email}</a></p>
            <p style={styles.footerItem}>📸 <strong>Instagram:</strong> <a href={`https://instagram.com/${STORE_CONFIG.instagram}`} target="_blank" rel="noreferrer" style={styles.link}>@{STORE_CONFIG.instagram}</a></p>
            <p style={styles.footerItem}>📍 <strong>Location:</strong> {STORE_CONFIG.location}</p>
          </div>

          <div style={styles.footerCol}>
            <h5 style={styles.footerHeading}>Why Madhavi Pickles?</h5>
            <ul style={styles.bulletList}>
              <li>✓ 100% Homemade with Pure Groundnut Oil</li>
              <li>✓ Traditional Sun-Dried Ingredients</li>
              <li>✓ Zero Chemical Preservatives or Colors</li>
              <li>✓ Hygienic Kitchen & Fresh Batches</li>
            </ul>
          </div>
        </div>
        <div style={styles.footerBottom}>
          <p>© {new Date().getFullYear()} Madhavi Pickles. All Rights Reserved. Handcrafted in India.</p>
        </div>
      </footer>
    </div>
  );
}

// Styling Constants (Warm Indian Pickles Theme: Terracotta Red, Deep Warm Brown, Saffron Amber, Clean Cream)
const styles = {
  container: { minHeight: '100vh', backgroundColor: '#FFFDF9', display: 'flex', flexDirection: 'column' },
  topBar: { backgroundColor: '#78350F', color: '#FEF3C7', padding: '8px 16px', fontSize: '13px', textAlign: 'center', fontWeight: 500 },
  header: { backgroundColor: '#451A03', color: '#FFFFFF', padding: '16px 24px', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' },
  headerContent: { maxWidth: '1240px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' },
  logoArea: { display: 'flex', alignItems: 'center', gap: '12px' },
  logoIcon: { fontSize: '36px' },
  brandTitle: { fontFamily: 'Playfair Display, serif', fontSize: '26px', fontWeight: 700, color: '#FEF3C7', letterSpacing: '0.5px' },
  brandSub: { fontSize: '12px', color: '#FDE68A' },
  headerActions: { display: 'flex', alignItems: 'center', gap: '12px' },
  menuCardBtn: { backgroundColor: '#78350F', color: '#FEF3C7', border: '1px solid #B45309', padding: '10px 16px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', fontSize: '13px' },
  cartButton: { backgroundColor: '#EA580C', color: '#FFF', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '14px', boxShadow: '0 2px 8px rgba(234, 88, 12, 0.4)' },

  hero: {
    position: 'relative',
    color: '#FFF',
    padding: '80px 20px 70px',
    textAlign: 'center',
    backgroundImage: 'linear-gradient(180deg, rgba(30, 12, 4, 0.74) 0%, rgba(45, 18, 5, 0.85) 60%, rgba(28, 25, 23, 0.95) 100%), url("/images/hero-banner.jpg")',
    backgroundPosition: 'center 35%',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    boxShadow: 'inset 0 0 100px rgba(0, 0, 0, 0.55)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  heroInner: { maxWidth: '850px', margin: '0 auto', width: '100%' },
  heroBadge: {
    display: 'inline-block',
    backgroundColor: 'rgba(254, 243, 199, 0.2)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    color: '#FEF3C7',
    padding: '6px 20px',
    borderRadius: '30px',
    fontSize: '12px',
    fontWeight: 700,
    marginBottom: '18px',
    border: '1px solid rgba(254, 243, 199, 0.35)',
    letterSpacing: '0.6px',
    textTransform: 'uppercase'
  },
  heroHeading: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '44px',
    marginBottom: '16px',
    color: '#FFFDF9',
    lineHeight: 1.25,
    fontWeight: 700,
    textShadow: '0 2px 12px rgba(0, 0, 0, 0.75)'
  },
  heroText: {
    fontSize: '17px',
    color: '#FDE68A',
    lineHeight: 1.6,
    marginBottom: '28px',
    maxWidth: '720px',
    margin: '0 auto 28px',
    textShadow: '0 1px 8px rgba(0, 0, 0, 0.65)'
  },
  heroCtaRow: { display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' },
  heroOrderBtn: {
    backgroundColor: '#EA580C',
    color: '#FFF',
    border: 'none',
    padding: '12px 28px',
    borderRadius: '10px',
    fontWeight: 700,
    cursor: 'pointer',
    fontSize: '15px',
    boxShadow: '0 4px 14px rgba(234, 88, 12, 0.45)',
    transition: 'all 0.2s ease'
  },
  heroMenuBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    backdropFilter: 'blur(6px)',
    WebkitBackdropFilter: 'blur(6px)',
    color: '#FEF3C7',
    border: '1px solid rgba(254, 243, 199, 0.45)',
    padding: '12px 24px',
    borderRadius: '10px',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.2s ease'
  },

  filterSection: { maxWidth: '1240px', margin: '24px auto 0', padding: '0 20px', width: '100%' },
  filterContent: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', backgroundColor: '#FFF', padding: '16px', borderRadius: '12px', border: '1px solid #E7E5E4', boxShadow: '0 2px 6px rgba(0,0,0,0.03)' },
  categoryTabs: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
  tabBtn: { backgroundColor: '#F5F5F4', color: '#44403C', border: '1px solid #E7E5E4', padding: '8px 16px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', fontSize: '13px', transition: 'all 0.2s' },
  tabBtnActive: { backgroundColor: '#9A3412', color: '#FFF', borderColor: '#9A3412' },
  searchBox: { display: 'flex', alignItems: 'center', backgroundColor: '#F5F5F4', padding: '8px 14px', borderRadius: '8px', border: '1px solid #E7E5E4', minWidth: '280px', flex: 1, maxWidth: '400px' },
  searchIcon: { marginRight: '8px', fontSize: '14px' },
  searchInput: { border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '13px', color: '#1C1917' },

  main: { maxWidth: '1240px', margin: '24px auto 50px', padding: '0 20px', width: '100%' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' },
  card: { backgroundColor: '#FFFFFF', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.06)', border: '1px solid #E7E5E4', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s' },
  imageWrapper: { position: 'relative', width: '100%', height: '190px', backgroundColor: '#F5F5F4', overflow: 'hidden' },
  cardImage: { width: '100%', height: '100%', objectFit: 'cover' },
  badgeNonVeg: { position: 'absolute', top: '10px', right: '10px', backgroundColor: '#991B1B', color: '#FFF', padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 },
  badgeVeg: { position: 'absolute', top: '10px', right: '10px', backgroundColor: '#166534', color: '#FFF', padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 },
  cardBody: { padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 },
  productName: { fontFamily: 'Playfair Display, serif', fontSize: '19px', fontWeight: 700, color: '#291104', marginBottom: '6px' },
  productDesc: { fontSize: '13px', color: '#78716C', lineHeight: 1.4, marginBottom: '14px', flex: 1 },

  weightSelector: { marginBottom: '16px', backgroundColor: '#FAFAF9', padding: '8px', borderRadius: '8px', border: '1px solid #F5F5F4' },
  weightLabel: { display: 'block', fontSize: '11px', fontWeight: 700, color: '#A8A29E', textTransform: 'uppercase', marginBottom: '6px' },
  weightPills: { display: 'flex', gap: '6px' },
  weightPill: { flex: 1, backgroundColor: '#FFF', border: '1px solid #D6D3D1', padding: '6px 4px', borderRadius: '6px', fontSize: '11px', fontWeight: 600, color: '#57534E', cursor: 'pointer', textAlign: 'center' },
  weightPillActive: { backgroundColor: '#78350F', color: '#FFF', borderColor: '#78350F' },

  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid #F5F5F4' },
  priceContainer: { display: 'flex', alignItems: 'baseline', gap: '2px' },
  priceSymbol: { fontSize: '15px', fontWeight: 700, color: '#B45309' },
  priceTag: { fontSize: '22px', fontWeight: 800, color: '#B45309' },
  forWeight: { fontSize: '11px', color: '#78716C', marginLeft: '4px' },
  addButton: { backgroundColor: '#EA580C', color: '#FFF', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '13px', boxShadow: '0 2px 6px rgba(234, 88, 12, 0.3)' },
  qtyControls: { display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#FEF3C7', padding: '3px 8px', borderRadius: '8px', border: '1px solid #FDE68A' },
  qtyBtn: { backgroundColor: '#9A3412', color: '#FFF', border: 'none', width: '26px', height: '26px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' },
  qtyText: { fontWeight: 700, fontSize: '14px', minWidth: '18px', textAlign: 'center', color: '#451A03' },

  floatingCartBar: { position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#1C1917', color: '#FFF', padding: '12px 24px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 10px 25px rgba(0,0,0,0.3)', zIndex: 900 },
  floatingViewBtn: { backgroundColor: '#EA580C', color: '#FFF', border: 'none', padding: '8px 16px', borderRadius: '20px', fontWeight: 700, cursor: 'pointer', fontSize: '13px' },

  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.65)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '16px' },
  modalContent: { backgroundColor: '#FFF', borderRadius: '14px', width: '100%', maxWidth: '580px', maxHeight: '92vh', overflowY: 'auto', padding: '24px', boxShadow: '0 20px 30px rgba(0,0,0,0.25)' },
  menuModalContent: { backgroundColor: '#FFF', borderRadius: '14px', width: '100%', maxWidth: '620px', maxHeight: '92vh', overflowY: 'auto', padding: '20px' },
  menuModalBody: { textAlign: 'center', marginTop: '12px' },
  menuModalImg: { width: '100%', height: 'auto', borderRadius: '8px', border: '1px solid #E7E5E4' },

  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid #E7E5E4', paddingBottom: '12px' },
  modalTitle: { fontFamily: 'Playfair Display, serif', fontSize: '22px', color: '#451A03', fontWeight: 700 },
  closeBtn: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#78716C' },

  cartReviewList: { backgroundColor: '#FAFAF9', padding: '14px', borderRadius: '10px', marginBottom: '16px', border: '1px solid #F5F5F4' },
  cartReviewItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px dashed #E7E5E4' },
  cartReviewQty: { display: 'flex', alignItems: 'center', gap: '8px' },
  miniQtyBtn: { backgroundColor: '#E7E5E4', border: 'none', width: '22px', height: '22px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },

  whatsappDirectBtn: { width: '100%', backgroundColor: '#25D366', color: '#FFF', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', marginBottom: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' },
  divider: { textAlign: 'center', margin: '14px 0', borderBottom: '1px solid #E7E5E4', lineHeight: '0.1em' },

  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  formSection: { display: 'flex', flexDirection: 'column', gap: '10px' },
  formSubHeading: { fontSize: '14px', fontWeight: 700, color: '#78350F', textTransform: 'uppercase', letterSpacing: '0.5px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 },
  rowGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
  label: { fontSize: '12px', fontWeight: 600, color: '#44403C' },
  input: { padding: '10px 12px', borderRadius: '8px', border: '1px solid #D6D3D1', fontSize: '14px', outline: 'none' },

  paymentOptions: { display: 'flex', flexDirection: 'column', gap: '8px' },
  radioCard: { display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderRadius: '8px', border: '1px solid', cursor: 'pointer', backgroundColor: '#FAFAF9' },
  radioText: { fontSize: '13px', fontWeight: 600, color: '#291104' },

  // --- UPI Styles ---
  upiContainerBox: { padding: '16px', backgroundColor: '#FFFBEB', borderRadius: '10px', border: '1px dashed #F59E0B', display: 'flex', flexDirection: 'column', gap: '12px' },
  upiAmountHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '8px', borderBottom: '1px solid #FEF3C7' },
  upiPayableLabel: { fontSize: '13px', fontWeight: 600, color: '#78350F' },
  upiPayableAmount: { fontSize: '20px', fontWeight: 800, color: '#B45309' },
  upiCard: { backgroundColor: '#FFF', padding: '12px', borderRadius: '8px', border: '1px solid #FDE68A' },
  upiIdRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' },
  upiLabel: { fontSize: '11px', color: '#78716C', textTransform: 'uppercase', fontWeight: 600 },
  upiVal: { fontSize: '15px', color: '#451A03' },
  copyBtn: { backgroundColor: '#FEF3C7', color: '#78350F', border: '1px solid #FDE68A', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' },
  copyBtnSuccess: { backgroundColor: '#15803D', color: '#FFF', border: 'none', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 600 },
  upiAppsNote: { fontSize: '11px', color: '#92400E', marginTop: '6px' },

  qrSection: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' },
  qrToggleBtn: { backgroundColor: '#78350F', color: '#FEF3C7', border: 'none', padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 700, cursor: 'pointer', width: '100%' },
  qrCard: { backgroundColor: '#FFF', padding: '16px', borderRadius: '10px', border: '1px solid #E7E5E4', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', width: '100%', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' },
  qrTitle: { fontSize: '13px', fontWeight: 700, color: '#451A03' },
  qrImg: { width: '180px', height: '180px', borderRadius: '8px', border: '1px solid #E7E5E4' },
  qrDesc: { fontSize: '11px', color: '#78716C', textAlign: 'center' },
  mobileDirectPayBtn: { backgroundColor: '#EA580C', color: '#FFF', textDecoration: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '12px', fontWeight: 700, textAlign: 'center', width: '100%', marginTop: '4px' },

  // --- COD Styles ---
  codBox: { padding: '16px', backgroundColor: '#F0FDF4', borderRadius: '10px', border: '1px solid #BBF7D0', display: 'flex', gap: '12px', alignItems: 'flex-start' },
  codIcon: { fontSize: '28px' },
  codContent: { display: 'flex', flexDirection: 'column', gap: '4px' },
  codTitle: { fontSize: '14px', color: '#166534', fontWeight: 700 },
  codDesc: { fontSize: '13px', color: '#15803D', lineHeight: 1.4 },

  summaryBox: { backgroundColor: '#FAFAF9', padding: '14px', borderRadius: '8px', border: '1px solid #E7E5E4', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14px' },
  summaryRow: { display: 'flex', justifyContent: 'space-between' },
  errorText: { color: '#DC2626', fontSize: '13px', fontWeight: 600, textAlign: 'center' },
  confirmBtn: { backgroundColor: '#EA580C', color: '#FFF', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '16px', fontWeight: 700, cursor: 'pointer', textAlign: 'center', boxShadow: '0 4px 12px rgba(234, 88, 12, 0.3)' },

  // --- Order Confirmation / Receipt Screen Styles ---
  receiptModalContent: { backgroundColor: '#FFF', borderRadius: '16px', width: '100%', maxWidth: '580px', maxHeight: '92vh', overflowY: 'auto', padding: '28px', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' },
  receiptHeader: { textAlign: 'center', marginBottom: '20px' },
  successBadge: { width: '48px', height: '48px', backgroundColor: '#166534', color: '#FFF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 900, margin: '0 auto 10px' },
  receiptTitle: { fontFamily: 'Playfair Display, serif', fontSize: '22px', color: '#451A03', fontWeight: 700, marginBottom: '4px' },
  receiptSub: { fontSize: '13px', color: '#78716C' },

  receiptMetaGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', backgroundColor: '#FFFBEB', padding: '14px', borderRadius: '10px', border: '1px solid #FDE68A', marginBottom: '18px' },
  receiptMetaCard: { display: 'flex', flexDirection: 'column', gap: '2px' },
  metaLabel: { fontSize: '11px', color: '#78716C', textTransform: 'uppercase', fontWeight: 600 },
  metaValue: { fontSize: '13px', color: '#1C1917', fontWeight: 600 },
  metaValueHighlight: { fontSize: '15px', color: '#78350F', fontWeight: 800 },
  statusBadgePaid: { display: 'inline-block', backgroundColor: '#DCFCE7', color: '#166534', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 },
  statusBadgeCod: { display: 'inline-block', backgroundColor: '#FEF3C7', color: '#92400E', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 },

  receiptSection: { marginBottom: '16px' },
  receiptSectionTitle: { fontSize: '13px', fontWeight: 700, color: '#78350F', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' },
  receiptAddressBox: { backgroundColor: '#FAFAF9', padding: '12px', borderRadius: '8px', border: '1px solid #E7E5E4', fontSize: '13px', color: '#44403C', lineHeight: 1.5 },
  receiptItemsList: { backgroundColor: '#FAFAF9', padding: '12px', borderRadius: '8px', border: '1px solid #E7E5E4', display: 'flex', flexDirection: 'column', gap: '6px' },
  receiptItemRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', paddingBottom: '6px', borderBottom: '1px dashed #E7E5E4' },
  receiptItemSub: { color: '#78716C', fontSize: '12px' },
  receiptTotalBox: { backgroundColor: '#FAFAF9', padding: '10px 12px', borderRadius: '8px', border: '1px solid #E7E5E4', marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px' },
  receiptTotalRow: { display: 'flex', justifyContent: 'space-between', color: '#57534E' },
  receiptGrandTotalRow: { display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '15px', borderTop: '1px solid #E7E5E4', paddingTop: '6px', marginTop: '2px' },

  receiptActions: { display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' },
  receiptWhatsappBtn: { width: '100%', backgroundColor: '#25D366', color: '#FFF', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' },
  receiptBtnRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' },
  receiptPrintBtn: { backgroundColor: '#F5F5F4', color: '#44403C', border: '1px solid #D6D3D1', padding: '10px', borderRadius: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' },
  receiptCloseBtn: { backgroundColor: '#78350F', color: '#FFF', border: 'none', padding: '10px', borderRadius: '8px', fontSize: '13px', fontWeight: 700, cursor: 'pointer' },

  footer: { backgroundColor: '#1C1917', color: '#F5F5F4', marginTop: 'auto', paddingTop: '40px' },
  footerContent: { maxWidth: '1240px', margin: '0 auto', padding: '0 20px 40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '32px' },
  footerCol: { display: 'flex', flexDirection: 'column', gap: '10px' },
  footerBrand: { fontFamily: 'Playfair Display, serif', fontSize: '22px', color: '#FEF3C7', fontWeight: 700 },
  footerTagline: { fontStyle: 'italic', color: '#FDE68A', fontSize: '13px' },
  footerDesc: { fontSize: '13px', color: '#A8A29E', lineHeight: 1.5 },
  footerHeading: { fontSize: '16px', fontWeight: 700, color: '#FEF3C7', marginBottom: '4px' },
  footerItem: { fontSize: '13px', color: '#D6D3D1', lineHeight: 1.5 },
  link: { color: '#FDE68A', textDecoration: 'none', fontWeight: 600 },
  bulletList: { listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: '#A8A29E' },
  footerBottom: { borderTop: '1px solid #292524', padding: '16px 20px', textAlign: 'center', fontSize: '12px', color: '#78716C' }
};
