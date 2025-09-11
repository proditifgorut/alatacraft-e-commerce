import { products as allProducts } from './data.js';

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
};

const masteryAdsData = {
    categories: [
        {
          title: 'Fondasi & Strategi',
          description: 'Bangun fondasi yang kokoh sebelum Anda beriklan.',
          resources: [
            { id: 'customer-avatar', icon: 'users', title: 'Worksheet Target Audiens', description: 'Definisikan pelanggan ideal untuk produk kerajinan Anda.', ctaText: 'Buka Worksheet', tag: 'Interaktif' },
            { id: 'usp-guide', icon: 'compass', title: 'Panduan Menentukan USP', description: 'Temukan keunikan produk eceng gondok Anda.', ctaText: 'Lihat Panduan', tag: 'Panduan' },
            { id: 'budget-calculator', icon: 'calculator', title: 'Kalkulator Anggaran Iklan', description: 'Dapatkan proyeksi realistis untuk penjualan produk Anda.', ctaText: 'Gunakan Kalkulator', tag: 'Interaktif' },
            { id: 'funnel-map', icon: 'map', title: 'Peta Strategi Funnel Iklan', description: 'Visualisasi perjalanan pelanggan dari kenal hingga beli.', ctaText: 'Lihat Peta', tag: 'Visual' },
          ],
        },
        {
          title: 'Aset Kreatif Siap Pakai',
          description: 'Hemat waktu dengan template dan formula yang sudah terbukti.',
          resources: [
            { id: 'canva-templates', icon: 'palette', title: '50+ Template Desain Canva', description: 'Template estetik untuk mempromosikan produk kerajinan.', ctaText: 'Lihat Preview', tag: 'Canva' },
            { id: 'copywriting-formulas', icon: 'file-text', title: 'Bank Formula Copywriting', description: 'Formula copywriting untuk menjual produk dengan cerita.', ctaText: 'Lihat Formula', tag: 'Template' },
            { id: 'vertical-video-checklist', icon: 'video', title: 'Checklist Video Vertikal', description: 'Panduan membuat video estetik untuk TikTok & Reels.', ctaText: 'Lihat Checklist', tag: 'Checklist' },
          ],
        },
    ],
    modals: {
        'customer-avatar': {
            title: 'Worksheet Target Audiens (Customer Avatar)',
            content: `<div class="space-y-6"><p class="text-gray-600">Isi worksheet ini untuk mendapatkan gambaran yang jelas tentang siapa pelanggan ideal Anda. Semakin detail, semakin baik.</p><div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-white rounded-lg border"><h3 class="text-lg font-bold text-primary col-span-full">Demografi</h3><div><label class="block text-sm font-medium text-gray-700 mb-1">Usia</label><input type="text" placeholder="Contoh: 28-45 tahun" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"></div><div><label class="block text-sm font-medium text-gray-700 mb-1">Pekerjaan</label><input type="text" placeholder="Contoh: Profesional muda, pemilik cafe" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-white rounded-lg border"><h3 class="text-lg font-bold text-primary col-span-full">Minat & Nilai</h3><div><label class="block text-sm font-medium text-gray-700 mb-1">Minat & Hobi</label><textarea placeholder="Contoh: Dekorasi rumah, sustainability, yoga" rows="3" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"></textarea></div><div><label class="block text-sm font-medium text-gray-700 mb-1">Nilai yang Dianut</label><textarea placeholder="Contoh: Peduli lingkungan, mendukung produk lokal" rows="3" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"></textarea></div></div></div>`
        },
        'usp-guide': {
            title: 'Panduan Menentukan USP',
            content: `<div class="space-y-6"><p class="text-gray-600">Unique Selling Proposition (USP) adalah alasan kuat mengapa pelanggan harus membeli produk kerajinan Anda, bukan yang lain.</p><div class="p-6 bg-white rounded-lg border"><h3 class="text-lg font-bold text-primary mb-4">Langkah 1: Identifikasi Keunikan</h3><ul class="space-y-2"><li class="flex items-start"><i data-lucide="check-circle" class="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0"></i><span><b>Kualitas Anyaman:</b> Lebih rapat, lebih rapi dari produk sejenis.</span></li><li class="flex items-start"><i data-lucide="check-circle" class="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0"></i><span><b>Desain:</b> Desain modern & minimalis, atau justru sangat etnik dan detail.</span></li><li class="flex items-start"><i data-lucide="check-circle" class="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0"></i><span><b>Cerita di Baliknya:</b> Dibuat oleh komunitas pengrajin tertentu, memberdayakan ibu-ibu, dll.</span></li></ul></div><div class="p-6 bg-white rounded-lg border"><h3 class="text-lg font-bold text-primary mb-4">Langkah 2: Rumuskan USP Anda</h3><p class="italic bg-gray-100 p-3 rounded-md">"Untuk [Target Audiens] yang [Kebutuhan/Masalah], [Brand Anda] menawarkan [Produk] dengan [Keunikan Anda]."</p><p class="text-gray-600 mt-3"><b>Contoh:</b> "Untuk para pecinta dekorasi yang peduli lingkungan, Alatacraft menawarkan keranjang anyam dengan desain modern yang 100% dibuat tangan oleh pengrajin lokal Yogyakarta."</p></div></div>`
        },
        'budget-calculator': {
            title: 'Kalkulator Anggaran & Proyeksi Iklan',
            content: `<div class="bg-gray-50 -m-6 md:-m-8 p-6 md:p-8"><p class="text-gray-600 mb-6">Geser slider untuk menyesuaikan dengan estimasi bisnis Anda dan lihat proyeksi hasilnya secara real-time.</p><div class="grid grid-cols-1 md:grid-cols-2 gap-8"><div class="space-y-6 bg-white p-6 rounded-lg border"><div><label class="block text-sm font-medium text-gray-700 mb-2">Anggaran Iklan Bulanan</label><input type="range" id="budget-slider" min="1000000" max="50000000" step="1000000" value="5000000" class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"><div id="budget-value" class="text-center text-lg font-bold text-accent mt-2">Rp 5.000.000</div></div><div><label class="block text-sm font-medium text-gray-700 mb-2">Estimasi Biaya per Klik (CPC)</label><input type="range" id="cpc-slider" min="500" max="5000" step="100" value="1500" class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"><div id="cpc-value" class="text-center text-lg font-bold text-accent mt-2">Rp 1.500</div></div><div><label class="block text-sm font-medium text-gray-700 mb-2">Estimasi Tingkat Konversi (CVR)</label><input type="range" id="cvr-slider" min="0.5" max="10" step="0.5" value="2" class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"><div id="cvr-value" class="text-center text-lg font-bold text-accent mt-2">2%</div></div></div><div class="bg-white p-6 rounded-lg border"><h4 class="text-xl font-bold text-primary mb-4 flex items-center"><i data-lucide="bar-chart" class="w-5 h-5 mr-2 text-accent"></i>Proyeksi Hasil Bulanan</h4><div class="space-y-4"><div class="flex justify-between items-center p-3 bg-gray-50 rounded-md"><span class="font-medium text-gray-700">Estimasi Klik</span><span id="clicks-result" class="text-lg font-bold text-primary">3.333</span></div><div class="flex justify-between items-center p-3 bg-gray-50 rounded-md"><span class="font-medium text-gray-700">Estimasi Konversi</span><span id="conversions-result" class="text-lg font-bold text-primary">67</span></div></div></div></div></div>`
        },
        'canva-templates': {
            title: '50+ Template Desain Iklan di Canva',
            content: `<div class="space-y-6"><p class="text-gray-600">Dapatkan akses ke 50+ template desain estetik siap pakai di Canva. Dirancang khusus untuk mempromosikan produk kerajinan.</p><div class="grid grid-cols-2 md:grid-cols-4 gap-4"><div class="bg-green-100 rounded-lg flex items-center justify-center p-4 aspect-square"><div class="text-center"><p class="font-bold text-gray-700">New Arrival</p></div></div><div class="bg-orange-100 rounded-lg flex items-center justify-center p-4 aspect-square"><div class="text-center"><p class="font-bold text-gray-700">Testimonial</p></div></div><div class="bg-blue-100 rounded-lg flex items-center justify-center p-4 aspect-square"><div class="text-center"><p class="font-bold text-gray-700">Behind the Scene</p></div></div><div class="bg-yellow-100 rounded-lg flex items-center justify-center p-4 aspect-square"><div class="text-center"><p class="font-bold text-gray-700">Limited Offer</p></div></div></div><div class="text-center mt-6"><a href="#" target="_blank" rel="noopener noreferrer" class="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">Buka 50+ Template di Canva</a></div></div>`
        },
        'copywriting-formulas': {
            title: 'Bank Formula Copywriting Iklan',
            content: `<div class="space-y-6"><div class="border-b border-gray-200"><nav class="-mb-px flex space-x-6"><button class="whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm border-accent text-accent">AIDA</button><button class="whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm border-transparent text-gray-500 hover:text-gray-700">PAS</button></nav></div><div class="grid grid-cols-1 md:grid-cols-2 gap-6"><div class="space-y-4"><div><h4 class="font-bold text-primary">Attention</h4><p class="text-gray-600 text-sm">Tarik perhatian dengan visual produk yang menawan.</p></div><div><h4 class="font-bold text-primary">Interest</h4><p class="text-gray-600 text-sm">Ceritakan kisah di balik produk.</p></div><div><h4 class="font-bold text-primary">Desire</h4><p class="text-gray-600 text-sm">Bantu audiens membayangkan produk di rumah mereka.</p></div><div><h4 class="font-bold text-primary">Action</h4><p class="text-gray-600 text-sm">Ajak mereka untuk "Miliki Sekarang".</p></div></div><div class="bg-white p-4 rounded-lg border italic"><p><strong>Contoh:</strong> "Sentuhan Alam di Sudut Ruangan Anda. Bayangkan keranjang 'Agung' ini menyimpan selimut hangat di samping sofa Anda, menambah sentuhan natural yang menenangkan. Hadirkan kehangatan ini ke rumah Anda. Klik 'Beli Sekarang'."</p></div></div></div>`
        },
    }
};

class App {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('alatacraft_cart')) || [];
        this.posCart = [];
        this.currentFilter = 'all';
        this.posSearchTerm = '';
        this.shippingCost = 0;
        this.lastOrderId = null;
    }

    init() {
        this.setupRouting();
        this.handleRouteChange();
        this.setupEventListeners();
        this.updateCartHeader();
        lucide.createIcons();
    }

    setupRouting() {
        window.addEventListener('hashchange', this.handleRouteChange.bind(this));
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                document.querySelector('#mobile-menu').classList.add('hidden');
            });
        });
    }

    handleRouteChange() {
        const hash = window.location.hash || '#/';
        document.querySelectorAll('.page-section').forEach(page => page.classList.add('hidden'));
        
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === hash) {
                link.classList.add('active');
            }
        });
        
        const isPOS = hash === '#/pos';
        document.getElementById('header').style.display = isPOS ? 'none' : 'block';
        document.getElementById('main-footer').style.display = isPOS ? 'none' : 'block';

        let pageId;
        switch(hash) {
            case '#/':
                pageId = 'home-page';
                this.renderHomePage();
                break;
            case '#/katalog-produk':
                pageId = 'collection-page';
                this.renderCollectionPage();
                break;
            case '#/mastery-ads':
                pageId = 'mastery-ads-page';
                this.renderMasteryAdsPage();
                break;
            case '#/pos':
                pageId = 'pos-page';
                this.renderPOSPage();
                break;
            case '#/keranjang':
                pageId = 'cart-page';
                this.renderCartPage();
                break;
            case '#/checkout':
                pageId = 'checkout-page';
                this.renderCheckoutPage();
                break;
            case '#/order-confirmation':
                pageId = 'order-confirmation-page';
                this.renderOrderConfirmationPage();
                break;
            case '#/tentang-kami':
                pageId = 'about-page';
                break;
            case '#/jadi-mitra':
                pageId = 'contact-page';
                break;
            default:
                pageId = 'home-page';
                break;
        }
        
        const activePage = document.getElementById(pageId);
        if (activePage) {
            activePage.classList.remove('hidden');
        }
        if (!isPOS) {
            window.scrollTo(0, 0);
        }
        lucide.createIcons();
    }

    setupEventListeners() {
        document.body.addEventListener('click', (e) => {
            const addToCartBtn = e.target.closest('.add-to-cart-btn');
            if (addToCartBtn) {
                e.preventDefault();
                const productId = addToCartBtn.dataset.productId;
                this.addToCart(productId, addToCartBtn);
            }
            if (e.target.closest('.cart-quantity-update')) {
                const button = e.target.closest('.cart-quantity-update');
                this.updateQuantity(button.dataset.productId, parseInt(button.dataset.change, 10));
            }
            if (e.target.closest('.cart-remove-item')) {
                this.removeFromCart(e.target.closest('.cart-remove-item').dataset.productId);
            }
            const resourceCard = e.target.closest('[data-modal-id]');
            if (resourceCard) {
                this.openModal(resourceCard.dataset.modalId);
            }
            const posProductCard = e.target.closest('.pos-product-card');
            if (posProductCard) {
                this.addToPOSCart(posProductCard.dataset.productId);
            }
            if (e.target.closest('.pos-quantity-update')) {
                const button = e.target.closest('.pos-quantity-update');
                this.updatePOSQuantity(button.dataset.productId, parseInt(button.dataset.change, 10));
            }
            if (e.target.closest('.pos-remove-item')) {
                this.removeFromPOSCart(e.target.closest('.pos-remove-item').dataset.productId);
            }
            if (e.target.id === 'pos-pay-button') {
                this.processPOSPayment();
            }
            if (e.target.id === 'place-order-button') {
                this.placeOrder();
            }
        });

        document.body.addEventListener('change', (e) => {
            if (e.target.name === 'shipping-method') {
                this.shippingCost = parseInt(e.target.value, 10);
                this.updateCheckoutSummary();
            }
        });

        document.getElementById('mobile-menu-button').addEventListener('click', () => {
            document.getElementById('mobile-menu').classList.toggle('hidden');
        });
        
        const filterContainer = document.getElementById('collection-filters');
        if (filterContainer) {
            filterContainer.addEventListener('click', (e) => {
                if (e.target.tagName === 'BUTTON') {
                    this.currentFilter = e.target.dataset.category;
                    this.renderCollectionPage();
                }
            });
        }
        
        document.getElementById('modal-close-button').addEventListener('click', () => this.closeModal());
        document.getElementById('modal-overlay').addEventListener('click', () => this.closeModal());
        
        document.getElementById('receipt-modal-overlay').addEventListener('click', () => this.closeReceiptModal());
        document.getElementById('receipt-new-transaction-button').addEventListener('click', () => this.startNewPOSTransaction());
        
        const posSearchInput = document.getElementById('pos-search-input');
        posSearchInput.addEventListener('input', (e) => {
            this.posSearchTerm = e.target.value;
            this.renderPOSProductGrid();
        });
    }

    renderProductCard(product) {
        return `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col p-0 border border-gray-200 hover:border-accent transition-colors duration-300 group">
                <a href="#/katalog-produk" class="block">
                    <img src="${product.image}" alt="${product.title}" class="w-full h-64 object-cover">
                </a>
                <div class="p-6 flex flex-col flex-grow">
                    <h3 class="text-lg font-bold text-primary mb-2 flex-grow">${product.title}</h3>
                    <div class="mb-4">
                        <div class="text-xl font-bold text-accent">${formatPrice(product.price)}</div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <button class="add-to-cart-btn bg-accent text-white px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center active:scale-95 w-full group-hover:bg-orange-700" data-product-id="${product.id}">
                            <i data-lucide="shopping-cart" class="w-4 h-4 mr-2"></i>
                            <span>Tambah</span>
                        </button>
                        <a href="https://wa.me/6281354803858?text=Halo%2C%20saya%20tertarik%20dengan%20produk%20'${encodeURIComponent(product.title)}'" target="_blank" class="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 transition-colors">
                            <i data-lucide="message-circle" class="w-5 h-5"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }

    renderResourceCard(resource) {
        const tagColors = { 'Panduan': 'bg-blue-100 text-blue-800', 'Checklist': 'bg-yellow-100 text-yellow-800', 'Interaktif': 'bg-indigo-100 text-indigo-800', 'Template': 'bg-pink-100 text-pink-800', 'Visual': 'bg-teal-100 text-teal-800', 'Canva': 'bg-purple-100 text-purple-800' };
        return `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col p-6 border border-gray-200 hover:border-accent transition-colors duration-300 group cursor-pointer" data-modal-id="${resource.id}">
                <div class="flex justify-between items-start mb-4">
                    <div class="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center"><i data-lucide="${resource.icon}" class="w-6 h-6 text-primary"></i></div>
                    <span class="px-3 py-1 text-xs font-semibold rounded-full ${tagColors[resource.tag] || 'bg-gray-100 text-gray-800'}">${resource.tag}</span>
                </div>
                <h3 class="text-lg font-bold text-primary mb-2 flex-grow">${resource.title}</h3>
                <p class="text-base-content text-sm mb-4">${resource.description}</p>
                <div class="w-full mt-auto text-sm font-medium text-accent group-hover:text-orange-700 transition-colors duration-300 flex items-center">
                    <span>${resource.ctaText}</span><i data-lucide="arrow-right" class="w-4 h-4 ml-2"></i>
                </div>
            </div>
        `;
    }

    renderHomePage() {
        const featuredProducts = allProducts.filter(p => p.popular).slice(0, 4);
        document.getElementById('featured-products-grid').innerHTML = featuredProducts.map(p => this.renderProductCard(p)).join('');
        lucide.createIcons();
    }

    renderCollectionPage() {
        const categories = ['all', ...new Set(allProducts.map(p => p.category))];
        document.getElementById('collection-filters').innerHTML = `<i data-lucide="filter" class="w-5 h-5 text-gray-600 flex-shrink-0"></i>` + categories.map(cat => `
            <button data-category="${cat}" class="px-4 py-2 rounded-full text-sm font-medium transition-colors flex-shrink-0 ${this.currentFilter === cat ? 'bg-primary text-white' : 'bg-gray-100 text-base-content hover:bg-gray-200'}">
                ${cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
        `).join('');

        const productsToRender = this.currentFilter === 'all' ? allProducts : allProducts.filter(p => p.category === this.currentFilter);
        document.getElementById('product-grid').innerHTML = productsToRender.map(p => this.renderProductCard(p)).join('');
        lucide.createIcons();
    }
    
    renderMasteryAdsPage() {
        document.getElementById('mastery-ads-content').innerHTML = masteryAdsData.categories.map(category => `
            <div>
                <div class="mb-8"><h2 class="text-3xl font-bold text-primary">${category.title}</h2><p class="text-base-content mt-2">${category.description}</p></div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">${category.resources.map(res => this.renderResourceCard(res)).join('')}</div>
            </div>
        `).join('');
        lucide.createIcons();
    }
    
    renderPOSPage() {
        this.renderPOSProductGrid();
        this.renderPOSTransaction();
    }
    
    renderPOSProductGrid() {
        const grid = document.getElementById('pos-product-grid');
        const searchTerm = this.posSearchTerm.toLowerCase();
        const productsToRender = allProducts.filter(p => p.title.toLowerCase().includes(searchTerm));
        
        if (productsToRender.length === 0) {
            grid.innerHTML = `<p class="col-span-full text-center text-gray-500 mt-8">Produk tidak ditemukan.</p>`;
            return;
        }

        grid.innerHTML = productsToRender.map(product => `
            <div class="pos-product-card bg-white rounded-lg shadow-md p-2 flex flex-col items-center text-center cursor-pointer hover:shadow-lg hover:border-accent border" data-product-id="${product.id}">
                <img src="${product.image}" alt="${product.title}" class="w-24 h-24 object-cover rounded-md mb-2">
                <h4 class="text-sm font-semibold text-primary flex-grow">${product.title}</h4>
                <p class="text-sm font-bold text-accent">${formatPrice(product.price)}</p>
            </div>
        `).join('');
    }

    renderPOSTransaction() {
        const cartContainer = document.getElementById('pos-cart');
        const summaryContainer = document.getElementById('pos-summary');

        if (this.posCart.length === 0) {
            cartContainer.innerHTML = `<div class="text-center text-gray-500 py-16"><i data-lucide="shopping-basket" class="mx-auto h-16 w-16 text-gray-400"></i><p class="mt-4">Keranjang kosong</p></div>`;
            summaryContainer.innerHTML = '';
            lucide.createIcons();
            return;
        }

        cartContainer.innerHTML = this.posCart.map(item => `
            <div class="flex items-center">
                <img src="${item.image}" alt="${item.title}" class="w-12 h-12 object-cover rounded-md">
                <div class="ml-3 flex-grow">
                    <p class="text-sm font-semibold text-primary truncate">${item.title}</p>
                    <p class="text-xs text-gray-500">${formatPrice(item.price)}</p>
                </div>
                <div class="flex items-center">
                    <button class="pos-quantity-update p-1 rounded-full bg-gray-200 hover:bg-gray-300" data-product-id="${item.id}" data-change="-1"><i data-lucide="minus" class="w-3 h-3 pointer-events-none"></i></button>
                    <span class="mx-2 text-sm font-medium">${item.quantity}</span>
                    <button class="pos-quantity-update p-1 rounded-full bg-gray-200 hover:bg-gray-300" data-product-id="${item.id}" data-change="1"><i data-lucide="plus" class="w-3 h-3 pointer-events-none"></i></button>
                </div>
                <p class="ml-3 w-20 text-right text-sm font-bold">${formatPrice(item.price * item.quantity)}</p>
                <button class="pos-remove-item text-gray-400 hover:text-red-500 ml-2" data-product-id="${item.id}"><i data-lucide="x" class="w-4 h-4 pointer-events-none"></i></button>
            </div>
        `).join('');

        const subtotal = this.posCart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const tax = subtotal * 0.11;
        const total = subtotal + tax;

        summaryContainer.innerHTML = `
            <div class="space-y-2 text-sm">
                <div class="flex justify-between"><span>Subtotal</span><span class="font-medium">${formatPrice(subtotal)}</span></div>
                <div class="flex justify-between"><span>Pajak (11%)</span><span class="font-medium">${formatPrice(tax)}</span></div>
                <div class="border-t my-2"></div>
                <div class="flex justify-between font-bold text-lg"><span>Total</span><span>${formatPrice(total)}</span></div>
            </div>
            <button id="pos-pay-button" class="w-full mt-4 bg-accent text-white px-6 py-3 rounded-lg hover:bg-orange-700 font-bold">BAYAR</button>
        `;
        lucide.createIcons();
    }

    addToPOSCart(productId) {
        const product = allProducts.find(p => p.id === productId);
        if (!product) return;
        const existingItem = this.posCart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.posCart.push({ ...product, quantity: 1 });
        }
        this.renderPOSTransaction();
    }

    updatePOSQuantity(productId, change) {
        const item = this.posCart.find(i => i.id === productId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromPOSCart(productId);
            } else {
                this.renderPOSTransaction();
            }
        }
    }

    removeFromPOSCart(productId) {
        this.posCart = this.posCart.filter(i => i.id !== productId);
        this.renderPOSTransaction();
    }

    processPOSPayment() {
        if (this.posCart.length === 0) return;
        const subtotal = this.posCart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const tax = subtotal * 0.11;
        const total = subtotal + tax;
        const transactionId = `ALTC-${Date.now()}`;

        const receiptContent = `
            <i data-lucide="check-circle" class="mx-auto h-16 w-16 text-green-500"></i>
            <h3 class="text-xl font-bold text-primary mt-4">Transaksi Berhasil</h3>
            <p class="text-sm text-gray-500">${transactionId}</p>
            <div class="text-left my-4 border-t border-b py-2 space-y-1">
                ${this.posCart.map(item => `
                    <div class="flex justify-between text-sm">
                        <span>${item.quantity}x ${item.title}</span>
                        <span>${formatPrice(item.price * item.quantity)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="text-left text-sm space-y-1">
                <div class="flex justify-between"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
                <div class="flex justify-between"><span>Pajak</span><span>${formatPrice(tax)}</span></div>
            </div>
            <div class="flex justify-between font-bold text-lg mt-2 border-t pt-2">
                <span>Total</span><span>${formatPrice(total)}</span>
            </div>
        `;
        document.getElementById('receipt-content').innerHTML = receiptContent;
        this.openReceiptModal();
    }

    startNewPOSTransaction() {
        this.posCart = [];
        this.closeReceiptModal();
        this.renderPOSTransaction();
    }

    renderCartPage() {
        const container = document.getElementById('cart-content');
        if (this.cart.length === 0) {
            container.innerHTML = `<div class="text-center py-16 border-2 border-dashed border-gray-300 rounded-lg"><i data-lucide="shopping-cart" class="mx-auto h-16 w-16 text-gray-400"></i><h2 class="mt-4 text-xl font-medium text-gray-900">Keranjang Anda kosong</h2><a href="#/katalog-produk" class="mt-6 inline-block bg-accent text-white px-6 py-3 rounded-lg hover:bg-orange-700">Mulai Belanja</a></div>`;
            lucide.createIcons();
            return;
        }

        const itemsHTML = this.cart.map(item => `
            <div class="flex items-center bg-gray-50 p-4 rounded-lg shadow-sm">
                <img src="${item.image}" alt="${item.title}" class="w-24 h-24 object-cover rounded-md" />
                <div class="ml-4 flex-grow"><h3 class="font-semibold text-primary">${item.title}</h3><p class="text-sm text-gray-500">${formatPrice(item.price)}</p><div class="flex items-center mt-2"><button class="cart-quantity-update p-1 rounded-full bg-gray-200 hover:bg-gray-300" data-product-id="${item.id}" data-change="-1"><i data-lucide="minus" class="w-4 h-4 pointer-events-none"></i></button><span class="mx-3 font-medium">${item.quantity}</span><button class="cart-quantity-update p-1 rounded-full bg-gray-200 hover:bg-gray-300" data-product-id="${item.id}" data-change="1"><i data-lucide="plus" class="w-4 h-4 pointer-events-none"></i></button></div></div>
                <div class="ml-4 text-right"><p class="font-bold text-accent">${formatPrice(item.price * item.quantity)}</p><button class="cart-remove-item text-gray-400 hover:text-red-500 mt-2" data-product-id="${item.id}"><i data-lucide="trash-2" class="w-5 h-5 pointer-events-none"></i></button></div>
            </div>`).join('');

        const totalPrice = this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);

        container.innerHTML = `<div class="grid grid-cols-1 lg:grid-cols-3 gap-8"><div class="lg:col-span-2 space-y-4">${itemsHTML}</div><div class="lg:col-span-1"><div class="bg-gray-50 p-6 rounded-lg shadow-sm sticky top-28"><h2 class="text-xl font-bold text-primary mb-4">Ringkasan Belanja</h2><div class="flex justify-between"><span>Subtotal (${totalItems} produk)</span><span class="font-medium">${formatPrice(totalPrice)}</span></div><div class="border-t my-4"></div><div class="flex justify-between font-bold text-lg"><span>Total</span><span>${formatPrice(totalPrice)}</span></div><a href="#/checkout" class="block text-center w-full mt-6 bg-accent text-white px-6 py-3 rounded-lg hover:bg-orange-700">Lanjutkan ke Checkout</a></div></div></div>`;
        lucide.createIcons();
    }

    renderCheckoutPage() {
        const container = document.getElementById('checkout-content');
        if (this.cart.length === 0) {
            window.location.hash = '#/keranjang';
            return;
        }

        this.shippingCost = 15000; // Default shipping cost

        container.innerHTML = `
            <h1 class="text-3xl font-bold text-primary mb-8">Checkout</h1>
            <div class="grid grid-cols-1 lg:grid-cols-5 gap-12">
                <form id="checkout-form" class="lg:col-span-3 space-y-8">
                    <div>
                        <h2 class="text-xl font-semibold text-primary mb-4">Informasi Kontak</h2>
                        <div class="space-y-4">
                            <div><label for="name" class="block text-sm font-medium text-gray-700">Nama Lengkap</label><input type="text" id="name" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent"></div>
                            <div><label for="email" class="block text-sm font-medium text-gray-700">Email</label><input type="email" id="email" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent"></div>
                            <div><label for="phone" class="block text-sm font-medium text-gray-700">Nomor Telepon</label><input type="tel" id="phone" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent"></div>
                        </div>
                    </div>
                    <div>
                        <h2 class="text-xl font-semibold text-primary mb-4">Alamat Pengiriman</h2>
                        <div class="space-y-4">
                            <div><label for="address" class="block text-sm font-medium text-gray-700">Alamat Lengkap</label><textarea id="address" rows="3" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent"></textarea></div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div><label for="city" class="block text-sm font-medium text-gray-700">Kota</label><input type="text" id="city" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent"></div>
                                <div><label for="postal-code" class="block text-sm font-medium text-gray-700">Kode Pos</label><input type="text" id="postal-code" required class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent"></div>
                            </div>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h2 class="text-xl font-semibold text-primary mb-4">Metode Pengiriman</h2>
                            <div class="space-y-3">
                                <label class="flex items-center p-3 border rounded-lg has-[:checked]:bg-primary/10 has-[:checked]:border-primary"><input type="radio" name="shipping-method" value="15000" class="h-4 w-4 text-primary focus:ring-accent" checked><span class="ml-3 text-sm">JNE Reguler (2-3 Hari) - ${formatPrice(15000)}</span></label>
                                <label class="flex items-center p-3 border rounded-lg has-[:checked]:bg-primary/10 has-[:checked]:border-primary"><input type="radio" name="shipping-method" value="25000" class="h-4 w-4 text-primary focus:ring-accent"><span class="ml-3 text-sm">J&T Express (1-2 Hari) - ${formatPrice(25000)}</span></label>
                                <label class="flex items-center p-3 border rounded-lg has-[:checked]:bg-primary/10 has-[:checked]:border-primary"><input type="radio" name="shipping-method" value="18000" class="h-4 w-4 text-primary focus:ring-accent"><span class="ml-3 text-sm">SiCepat (2-3 Hari) - ${formatPrice(18000)}</span></label>
                            </div>
                        </div>
                        <div>
                            <h2 class="text-xl font-semibold text-primary mb-4">Metode Pembayaran</h2>
                            <div class="space-y-3">
                                <label class="flex items-center p-3 border rounded-lg has-[:checked]:bg-primary/10 has-[:checked]:border-primary"><input type="radio" name="payment-method" value="bank" class="h-4 w-4 text-primary focus:ring-accent" checked><span class="ml-3 text-sm">Transfer Bank</span></label>
                                <label class="flex items-center p-3 border rounded-lg has-[:checked]:bg-primary/10 has-[:checked]:border-primary"><input type="radio" name="payment-method" value="ewallet" class="h-4 w-4 text-primary focus:ring-accent"><span class="ml-3 text-sm">E-Wallet (GoPay, OVO)</span></label>
                                <label class="flex items-center p-3 border rounded-lg has-[:checked]:bg-primary/10 has-[:checked]:border-primary"><input type="radio" name="payment-method" value="cod" class="h-4 w-4 text-primary focus:ring-accent"><span class="ml-3 text-sm">Bayar di Tempat (COD)</span></label>
                            </div>
                        </div>
                    </div>
                </form>
                <div class="lg:col-span-2">
                    <div class="bg-gray-50 p-6 rounded-lg shadow-sm sticky top-28">
                        <h2 class="text-xl font-bold text-primary mb-4">Ringkasan Pesanan</h2>
                        <div id="checkout-summary-items" class="space-y-3 max-h-60 overflow-y-auto pr-2"></div>
                        <div class="border-t my-4"></div>
                        <div id="checkout-summary-totals" class="space-y-2"></div>
                        <button id="place-order-button" class="w-full mt-6 bg-accent text-white px-6 py-3 rounded-lg hover:bg-orange-700 font-bold">Buat Pesanan</button>
                    </div>
                </div>
            </div>
        `;
        this.updateCheckoutSummary();
        lucide.createIcons();
    }

    updateCheckoutSummary() {
        const itemsContainer = document.getElementById('checkout-summary-items');
        const totalsContainer = document.getElementById('checkout-summary-totals');
        
        if (!itemsContainer || !totalsContainer) return;

        itemsContainer.innerHTML = this.cart.map(item => `
            <div class="flex justify-between items-center text-sm">
                <div class="flex items-center">
                    <img src="${item.image}" class="w-12 h-12 rounded-md object-cover mr-3">
                    <div>
                        <p class="font-medium text-primary">${item.title}</p>
                        <p class="text-gray-500">${item.quantity} x ${formatPrice(item.price)}</p>
                    </div>
                </div>
                <p class="font-semibold">${formatPrice(item.quantity * item.price)}</p>
            </div>
        `).join('');

        const subtotal = this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const total = subtotal + this.shippingCost;

        totalsContainer.innerHTML = `
            <div class="flex justify-between text-sm"><span>Subtotal</span><span class="font-medium">${formatPrice(subtotal)}</span></div>
            <div class="flex justify-between text-sm"><span>Pengiriman</span><span class="font-medium">${formatPrice(this.shippingCost)}</span></div>
            <div class="border-t my-2"></div>
            <div class="flex justify-between font-bold text-lg"><span>Total</span><span>${formatPrice(total)}</span></div>
        `;
    }

    placeOrder() {
        const form = document.getElementById('checkout-form');
        if (form.checkValidity()) {
            this.lastOrderId = `ALTC-${Date.now()}`;
            this.cart = [];
            this.saveCart();
            this.updateCartHeader();
            window.location.hash = '#/order-confirmation';
        } else {
            form.reportValidity();
        }
    }

    renderOrderConfirmationPage() {
        const orderIdContainer = document.getElementById('confirmation-order-id');
        if (this.lastOrderId) {
            orderIdContainer.textContent = `Nomor Pesanan Anda: ${this.lastOrderId}`;
        } else {
            // If user lands here directly, redirect them
            window.location.hash = '#/';
        }
        lucide.createIcons();
    }

    addToCart(productId, buttonElement) {
        const product = allProducts.find(p => p.id === productId);
        if (!product) return;
        const existingItem = this.cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.cart.push({ ...product, quantity: 1 });
        }
        this.saveCart();
        this.updateCartHeader();
        
        buttonElement.innerHTML = '<i data-lucide="check" class="w-4 h-4 mr-2"></i> <span>Ditambahkan</span>';
        lucide.createIcons();
        setTimeout(() => {
            buttonElement.innerHTML = '<i data-lucide="shopping-cart" class="w-4 h-4 mr-2"></i> <span>Tambah</span>';
            lucide.createIcons();
        }, 2000);
    }

    updateQuantity(productId, change) {
        const item = this.cart.find(i => i.id === productId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                this.saveCart();
                this.updateCartHeader();
                this.renderCartPage();
            }
        }
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(i => i.id !== productId);
        this.saveCart();
        this.updateCartHeader();
        this.renderCartPage();
    }

    saveCart() {
        localStorage.setItem('alatacraft_cart', JSON.stringify(this.cart));
    }

    updateCartHeader() {
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const cartCountElement = document.getElementById('cart-item-count');
        if (cartCountElement) {
            cartCountElement.textContent = totalItems;
            cartCountElement.classList.toggle('hidden', totalItems === 0);
        }
    }

    openModal(modalId) {
        const modalData = masteryAdsData.modals[modalId];
        if (!modalData) return;
        document.getElementById('modal-title').textContent = modalData.title;
        document.getElementById('modal-content').innerHTML = modalData.content;
        document.getElementById('resource-modal').classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        lucide.createIcons();
        if (modalId === 'budget-calculator') this.setupBudgetCalculator();
    }

    closeModal() {
        document.getElementById('resource-modal').classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    }
    
    openReceiptModal() {
        document.getElementById('receipt-modal').classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        lucide.createIcons();
    }

    closeReceiptModal() {
        document.getElementById('receipt-modal').classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    }
    
    setupBudgetCalculator() {
        const budgetSlider = document.getElementById('budget-slider');
        const cpcSlider = document.getElementById('cpc-slider');
        const cvrSlider = document.getElementById('cvr-slider');
        const budgetValue = document.getElementById('budget-value');
        const cpcValue = document.getElementById('cpc-value');
        const cvrValue = document.getElementById('cvr-value');
        const clicksResult = document.getElementById('clicks-result');
        const conversionsResult = document.getElementById('conversions-result');

        const updateCalculator = () => {
            const budget = parseInt(budgetSlider.value, 10);
            const cpc = parseInt(cpcSlider.value, 10);
            const cvr = parseFloat(cvrSlider.value);
            const clicks = cpc > 0 ? Math.round(budget / cpc) : 0;
            const conversions = Math.round(clicks * (cvr / 100));

            budgetValue.textContent = formatPrice(budget);
            cpcValue.textContent = formatPrice(cpc);
            cvrValue.textContent = `${cvr}%`;
            clicksResult.textContent = new Intl.NumberFormat('id-ID').format(clicks);
            conversionsResult.textContent = new Intl.NumberFormat('id-ID').format(conversions);
        };

        [budgetSlider, cpcSlider, cvrSlider].forEach(slider => slider.addEventListener('input', updateCalculator));
        updateCalculator();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
});
