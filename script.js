
const products = [
    {
  id: 1,
  name: 'Van Heusen Men Cotton Regular Fit Solid T-Shirt Crew Neck, Short Sleeves',
  category: 'Men',
  price: '₹729',
  originalPrice: '₹2,499',
  discount: '70% off',
  ratings: 48,
  
  image: '174b5ea6085ee061c43c7b93059e7ac5.jpg'
},
{
  id: 2,
  name: 'Boldfit Jacket For Men Winter Wear Nylon Winter Standard Length Jacket',
  category: 'Men',
  price: '₹980',
  originalPrice: '₹1,299',
  discount: '20% off',
  ratings: 44,
  
  image: '02-lestrange.webp'
},
{
  id: 3,
  name: ' Symbol Men Cotton Rich Stretchable Jeans | Casual Denim Slim Fit',
  category: 'Men',
  price: '₹840',
  originalPrice: '₹1,599',
  discount: '30% off',
  ratings: 40,
  
  image: '634ee48fe842ab0dc05e1df8-mens-jeans-denim-jeans-regular-fit-5.jpg'
},

{
  id: 4,
  name: 'Mast & Harbour Men Regular Fit Striped Casual Shirt',
  category: 'Men',
  price: '₹700',
  originalPrice: '₹1,399',
  discount: '20% off',
  ratings: 42,
  
  image: 'il_300x300.5819336339_far3.jpg'
},
{
  id: 5,
  name: 'Miraan Men Cotton Regular Fit Casual Denim Shirt (SIGDENIMM)',
  category: 'Men',
  price: '₹900',
  originalPrice: '₹2,499',
  discount: '40% off',
  ratings: 47,
  
  image: 'e56b799b365e63c41041feb38fb7e965.jpg'
},
{
  id: 6,
  name: 'Mast & Harbour Men Regular Fit Striped Casual Shirt',
  category: 'Men',
  price: '₹970',
  originalPrice: '₹2,699',
  discount: '30% off',
  ratings: 41,
  
  image: 'men-s-white-cotton-shirt-538469-1661765773-1.webp'
},
{
  id: 7,
  name: 'Meesan Women Casual Ethnic 3/4 Sleeve Printed Tunic',
  category: 'Women',
  price: '₹700',
  originalPrice: '₹1,299',
  discount: '40% off',
  ratings: 39,
  
  image: 'kessa-wsr353-amrita-block-print-short-kurti-front-hd.jpg'
},
{
  id: 8,
  name: 'DZZO Women Cotton Printed Night Suit Set of T-Shirt & Pyjama, Night wear Dress',
  category: 'Women',
  price: '₹500',
  originalPrice: '₹1,199',
  discount: '60% off',
  ratings: 45,
  
  image: 'different-types-of-nightwear-for-women-bewakoof-blog-11-1615361640.webp'
},
{
  id: 9,
  name: 'SWORNOF Women Patola Silk Saree With Unstitched Boluse Piece',
  category: 'Women',
  price: '₹1000',
  originalPrice: '₹1,299',
  discount: '45% off',
  ratings: 42,
  
  image: 'Silk-Saree-with-blouse-in-Pink-colour-13411.jpg'
},
{
  id: 10,
  name: 'SHOPPING QUEEN Women Rayon Straight Kurta',
  category: 'Women',
  price: '₹400',
  originalPrice: '₹699',
  discount: '55% off',
  ratings: 37,
  
  image: 'Chikan-Kurtis.webp'
},
{
  id: 11,
  name: 'Pro-Ethic Style Developer Boy Cotton Striped Kurta Pyjama ',
  category: 'Kids',
  price: '₹700',
  originalPrice: '₹999',
  discount: '60% off',
  ratings: 40,
  
  image: 'kids dangri casual wear.jpg'
},
{
  id: 12,
  name: 'Kidbea® Baby Girls Midi/Knee Frocks Birthday Gift ',
  category: 'Kids',
  price: '₹500',
  originalPrice: '₹799',
  discount: '70% off',
  ratings: 48,
  
  image: 'p7-2.jpg'
},
{
  id: 13,
  name: 'T-Shirt Shorts Combo - Kids Dress For Boys & Girls',
  category: 'Kids',
  price: '₹900',
  originalPrice: '₹2,499',
  discount: '20% off',
  ratings: 44,
  
  image: 'fashion-model-kids-free-photo.jpg'
},
{
  id: 14,
  name: 'Loyable Half Sleeves T-Shirt & Half Pant Set | Baby Boys ',
  category: 'Kids',
  price: '₹750',
  originalPrice: '1,299',
  discount: '50% off',
  ratings: 43,
  
  image: '53c1cb8eb8da01fa3f3216446aef0c34.jpg'
},
{
  id: 15,
  name: 'AJ DEZINES Cotton ZigZag Print Bhai Behen Boys Kurta Set',
  category: 'Kids',
  price: '₹700',
  originalPrice: '₹1,299',
  discount: '50% off',
  ratings: 41,
  
  image: '25ea93212fa964b90112624b493b4eaa.jpg'
},
{
  id: 16,
  name: 'Girls Cotton Striped Knee Length Shirt Dress | Full Sleeve Party Dress',
  category: 'Kids',
  price: '₹400',
  originalPrice: '₹1,499',
  discount: '60% off',
  ratings: 47,
  
  image: 'fbfa7456-8758-40f0-a324-3eaafafa21661662824302149Dresses1.jpg'
},
 {
  id: 17,
  name: 'ARAMISH Men Genuine Leather Moccasin Slip On Formal Shoes',
  category: 'Shoes',
  price: '₹650',
  originalPrice: '₹999',
  discount: '70% off',
  ratings: 40,
  
  image: 'oxford-shoes-6078993_1280.jpg'
},
{
  id: 18,
  name: 'BRUTON Velox-740 Running Shoes Lightweight Sport Shoes for Men',
  category: 'Shoes',
  price: '₹2000',
  originalPrice: '₹2,499',
  discount: '30% off',
  ratings: 41,
  
  image: 'beautiful-shoes-generative-ai-free-photo.jpg'
},
{
  id: 19,
  name: 'Bacca Bucci Mens Ironman Running Shoes',
  category: 'Shoes',
  price: '₹1000',
  originalPrice: '₹2,479',
  discount: '20% off',
  ratings: 38,
  image: 'OIP.jpg'
},
 {
  id: 20,
  name: 'DOODLE B5 Hardbound Spiral Notebook Diary | 160 Undated Ruled Pages',
  category: 'Books',
  price: '₹900',
  originalPrice: '₹2,499',
  discount: '60% off',
  ratings: 34,
  image: 'getty_655998316_2000149920009280207_354374.jpg'
},
{
  id: 21,
  name: 'THE KIDS BOOK OF AWESOME RIDDLES',
  category: 'Books',
  price: '₹970',
  originalPrice: '₹1,299',
  discount: '40% off',
  ratings: 45,
  image: '60539434.jpg'
},
{
  id: 22,
  name: 'Moral Story Books for Kids|English Short Stories with Colourful Pictures',
  category: 'Books',
  price: '₹690',
  originalPrice: '₹1,499',
  discount: '50% off',
  ratings: 38,
  image: '2819733.jpg'
},  
{
  id: 23,
  name: 'Skybags Riddle 1 Black 45 Cms Casual Standard Backpack',
  category: 'Bag',
  price: '₹700',
  originalPrice: '₹1,499',
  discount: '35% off',
  ratings: 49,
  image: 'school-bags.jpg'
},
{
  id: 24,
  name: 'Messenger Slings Bag, Cross Body Travel/Office One Side Shoulder Bag',
  category: 'Bag',
  price: '₹760',
  originalPrice: '₹2,299',
  discount: '30% off',
  ratings: 48,
  image: 'OIP (2).jpg'
},  
{
  id: 25,
  name: 'Airish Women Hand Bag/Shoulder Bag, MULTIPAL USE for School & Office',
  category: 'Bag',
  price: '₹990',
  originalPrice: '₹2,399',
  discount: '15% off',
  ratings: 41,
  image: 'beautiful-elegance-and-luxury-fashion-women-handbag-or-purse-a-glamour-female-leather-hand-made-bag-concept-by-ai-generated-free-photo.jpg'
},  
{
  id: 26,
  name: 'Skybags Smol 15L Casual Drawstring Daypack',
  category: 'Bag',
  price: '₹1900',
  originalPrice: '₹2,499',
  discount: '25% off',
  ratings: 47,
  image: '1514-blue-bag-isolated-on-a-transparent-background-photo.jpg'
},      
{
  id: 27,
  name: 'VINCENT CHASE EYEWEAR By Lenskart |Full Rim Square Sunglasses',
  category: 'Sunglass',
  price: '₹220',
  originalPrice: '₹200',
  discount: '20% off',
  ratings: 42,
  image: 'OIP (3).jpg'
}, 
{
  id: 28,
  name: 'IFLASH Small Octagonal Polarized Sunglasses for Women Men Classic Retro',
  category: 'Sunglass',
  price: '₹100',
  originalPrice: '₹206',
  discount: '70% off',
  ratings: 41,
  image: 'OIP (1).jpg'
}, 
{
  id: 29,
  name: 'Metal Frame Polygon Sun Glasses UV400 Protection',
  category: 'Sunglass',
  price: '₹200',
  originalPrice: '₹499',
  discount: '10% off',
  ratings: 40,
  image: 'Saint-Laurent-Sunglasses-SL312M-011-58fw1500fh937.5.png'
}, 
{
  id: 30,
  name: 'SUGAR Cosmetics Matte Attack Lipstick for Women | Transferproof',
  category: 'Beauty',
  price: '₹350',
  originalPrice: '₹459',
  discount: '20% off',
  ratings: 36,
  image: 'OIP (5).jpg'
}, 
{
  id: 31,
  name: 'Maybelline New York Instant Age Rewind Dark Circles Treatment Concealer',
  category: 'Beauty',
  price: '₹250',
  originalPrice: '₹499',
  discount: '40% off',
  ratings: 35,
  image: 'OIP (4).jpg'
}, 
{
  id: 32,
  name: 'FACES CANADA Ultime Pro Twist Eye Kajal Liner - Brown, 0.35g ',
  category: 'Beauty',
  price: '₹200',
  originalPrice: '₹155',
  discount: '60% off',
  ratings: 46,
  image: 'OIP (6).jpg'
}, 
{
  id: 33,
  name: 'Pink colour lakme nailpolish-pink, 0.45g',
  category: 'Beauty',
  price: '₹100',
  originalPrice: '₹150',
  discount: '50% off',
  ratings: 48,
  image: 'pngtree-above-view-of-bottle-with-spilled-pink-nail-polish-image_15682490.jpg'
}, 
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    updateCartCount();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
}

function updateQuantity(productId, quantity) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity = quantity;
        if (cartItem.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Search functionality
function searchProducts(query) {
    return products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase())
    );
}

// Filter by category
function filterByCategory(category) {
    if (category === 'All category') return products;
    return products.filter(product => product.category === category);
}

// Render products
function renderProducts(productList) {
    const container = document.getElementById('products-container');
    if (!container) return;
    container.innerHTML = '';
    productList.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        let priceHTML = `<p>${product.price}</p>`;
        if (product.originalPrice) {
            priceHTML = `<p><s>${product.originalPrice}</s> ${product.price}</p>`;
        }
        let discountHTML = '';
        if (product.discount) {
            discountHTML = `<span class="discount-badge">${product.discount}</span>`;
        }
        let ratingsHTML = '';
        if (product.ratings) {
            ratingsHTML = `<p>Ratings: ${product.ratings} ★</p>`;
        }
        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            ${priceHTML}
            ${discountHTML}
            ${ratingsHTML}
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        container.appendChild(productDiv);
    });
}

// Render cart
function renderCart() {
    const container = document.getElementById('cart-container');
    if (!container) return;
    container.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>$${item.price}</p>
            <input type="number" value="${item.quantity}" onchange="updateQuantity(${item.id}, this.value)">
            <button onclick="removeFromCart(${item.id})" aria-label="Remove ${item.name} from cart">Remove</button>
        `;
        container.appendChild(itemDiv);
        total += item.price * item.quantity;
    });
    document.getElementById('cart-total').textContent = total.toFixed(2);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    // For products page
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
        renderProducts(filterByCategory(category));
    } else {
        renderProducts(products);
    }
    // For cart page
    renderCart();
    // Search
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value;
            const filtered = query ? searchProducts(query) : products;
            renderProducts(filtered);
        });
    }
    
    // Login form alert
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Login successful!');
        });
    }
});
