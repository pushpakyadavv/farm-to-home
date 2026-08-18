// urdu-language.js
// Farm To Home - Complete Urdu Language Support for All Pages
// Include this file after your existing translation system

(function() {
    'use strict';

    // ============================================
    // COMPLETE URDU TRANSLATIONS FOR ALL PAGES
    // ============================================
    
    const urduTranslations = {
        // Common translations used across all pages
        common: {
            home: "گھر",
            map: "نقشہ",
            cart: "کارٹ",
            profile: "پروفائل",
            voice: "آواز",
            searchPlaceholder: "تازہ پیداوار تلاش کریں...",
            addToCart: "کارٹ میں شامل کریں",
            noResults: "کے لیے کوئی مصنوعات نہیں ملی",
            voiceSearched: "تلاش کیا گیا",
            voiceListening: "سن رہا ہوں... اب بولیں",
            voiceCancel: "منسوخ کریں",
            voiceError: "آواز پہچانی نہیں گئی",
            voiceNotSupported: "آواز کی تلاش تعاون یافتہ نہیں",
            weather: "دھوپ",
            location: "نئی دہلی",
            farmer: "👨‍🌾 کسان",
            consumer: "👨 صارف",
            organic: "نامیاتی",
            quantity: "مقدار",
            total: "کل",
            subtotal: "ذیلی کل",
            delivery: "ڈیلیوری چارجز",
            free: "مفت",
            checkout: "چیک آؤٹ",
            cancel: "منسوخ کریں",
            confirm: "تصدیق کریں",
            save: "محفوظ کریں",
            delete: "حذف کریں",
            edit: "ترمیم کریں",
            view: "دیکھیں",
            loading: "لوڈ ہو رہا ہے...",
            success: "کامیاب!",
            error: "خرابی!",
            warning: "انتباہ!"
        },

        // home.html translations
        home: {
            searchPlaceholder: "تازہ پیداوار تلاش کریں...",
            farmer: "👨‍🌾 کسان",
            consumer: "👨 صارف",
            home: "گھر",
            map: "نقشہ",
            cart: "کارٹ",
            profile: "پروفائل",
            addToCart: "کارٹ میں شامل کریں",
            weather: "دھوپ",
            location: "نئی دہلی",
            voiceListening: "سن رہا ہوں... اب بولیں",
            voiceCancel: "منسوخ کریں",
            voiceError: "آواز پہچانی نہیں گئی",
            voiceNotSupported: "آواز کی تلاش تعاون یافتہ نہیں",
            voiceSearched: "تلاش کیا گیا",
            noResults: "کے لیے کوئی مصنوعات نہیں ملی",
            micLabel: "آواز",
            allCategories: "سب",
            vegetables: "سبزیاں",
            fruits: "پھل",
            dairy: "دودھ کی مصنوعات"
        },

        // add-product.html translations
        addProduct: {
            pageTitle: "نیا پروڈکٹ شامل کریں",
            imageLabel: "پروڈکٹ کی تصویر",
            nameLabel: "پروڈکٹ کا نام",
            priceLabel: "قیمت (₹)",
            unitLabel: "اکائی",
            categoryLabel: "زمرو",
            stockLabel: "اسٹاک کی مقدار",
            publish: "پروڈکٹ شائع کریں",
            uploadImage: "تصویر اپ لوڈ کریں",
            selectUnit: "اکائی منتخب کریں",
            kilogram: "کلوگرام (کلو)",
            dozen: "درجن",
            piece: "ٹکڑا",
            vegetables: "سبزیاں",
            fruits: "پھل",
            dairy: "دودھ کی مصنوعات",
            fillRequired: "براہ کرم تمام ضروری فیلڈز بھریں",
            productListed: "پروڈکٹ کامیابی سے درج ہو گئی!"
        },

        // cart.html translations
        cart: {
            cartTitle: "میرا کارٹ",
            emptyTitle: "آپ کا کارٹ خالی ہے",
            emptyMsg: "کچھ تازہ پیداوار شامل کریں",
            browseBtn: "پروڈکٹس براؤز کریں",
            subtotal: "ذیلی کل",
            delivery: "ڈیلیوری چارجز",
            total: "کل",
            checkout: "چیک آؤٹ پر جائیں",
            free: "مفت",
            home: "گھر",
            map: "نقشہ",
            cart: "کارٹ",
            profile: "پروفائل",
            micLabel: "آواز",
            voiceListening: "سن رہا ہوں... اب بولیں",
            voiceCancel: "منسوخ کریں",
            voiceError: "آواز پہچانی نہیں گئی",
            itemRemoved: "آئٹم حذف کر دی گئی",
            updateCart: "کارٹ اپ ڈیٹ کریں"
        },

        // checkout.html translations
        checkout: {
            addressTitle: "ڈیلیوری ایڈریس",
            paymentTitle: "ادائیگی کا طریقہ",
            summaryTitle: "آرڈر کا خلاصہ",
            addAddress: "نیا ایڈریس شامل کریں",
            placeOrder: "آرڈر دیں",
            cod: "کیش آن ڈیلیوری",
            card: "کریڈٹ/ڈیبٹ کارڈ",
            upi: "یو پی آئی",
            netbanking: "نیٹ بینکنگ",
            subtotal: "ذیلی کل",
            delivery: "ڈیلیوری چارجز",
            total: "کل",
            free: "مفت",
            home: "گھر",
            cart: "کارٹ",
            orders: "آرڈرز",
            profile: "پروفائل",
            selectAddress: "براہ کرم ایڈریس منتخب کریں",
            selectPayment: "براہ کرم ادائیگی کا طریقہ منتخب کریں",
            orderPlaced: "آرڈر کامیابی سے دیا گیا!",
            fullName: "مکمل نام",
            street: "گلی کا پتہ",
            city: "شہر",
            pincode: "پن کوڈ",
            phone: "فون نمبر"
        },

        // edit-profile.html translations
        editProfile: {
            pageTitle: "پروفائل میں ترمیم کریں",
            name: "پورا نام",
            email: "ای میل ایڈریس",
            phone: "فون نمبر",
            address: "پتہ",
            city: "شہر",
            role: "کردار",
            consumer: "صارف",
            farmer: "کسان",
            save: "تبدیلیاں محفوظ کریں",
            changePhoto: "تصویر تبدیل کریں",
            profileUpdated: "پروفائل اپڈیٹ ہو گیا!",
            back: "واپس"
        },

        // farmers.html translations
        farmers: {
            home: "گھر",
            map: "نقشہ",
            cart: "کارٹ",
            profile: "پروفائل",
            micLabel: "آواز",
            nearbyFarmers: "قریبی کسان",
            kmAway: "کلومیٹر دور",
            reviews: "جائزے",
            viewFarmer: "دیکھیں",
            you: "آپ",
            farmerLocation: "کسان کا مقام"
        },

        // index.html (splash screen) translations
        index: {
            tagline: "کھیت سے براہ راست آپ تک",
            loading: "لوڈ ہو رہا ہے..."
        },

        // login.html translations
        login: {
            welcome: "خوش آمدید واپس",
            subtitle: "اپنے فارم ٹو ہوم اکاؤنٹ میں لاگ ان کریں",
            emailPlaceholder: "ای میل ایڈریس",
            passwordPlaceholder: "پاس ورڈ",
            remember: "مجھے یاد رکھیں",
            forgot: "پاس ورڈ بھول گئے؟",
            login: "لاگ ان",
            or: "یا لاگ ان کریں",
            noAccount: "اکاؤنٹ نہیں ہے؟",
            signup: "سائن اپ",
            theme: "ڈارک",
            enterCredentials: "براہ کرم ای میل اور پاس ورڈ درج کریں",
            loginSuccess: "لاگ ان کامیاب!",
            googleLogin: "گوگل",
            facebookLogin: "فیس بک",
            appleLogin: "ایپل"
        },

        // my-products.html translations
        myProducts: {
            pageTitle: "میری پروڈکٹس",
            noProducts: "ابھی تک کوئی پروڈکٹ درج نہیں ہے",
            addProducts: "اپنی پہلی پروڈکٹ شامل کرنے کے لیے + پر کلک کریں",
            home: "گھر",
            map: "نقشہ",
            cart: "کارٹ",
            profile: "پروفائل",
            micLabel: "آواز",
            voiceListening: "سن رہا ہوں... اب بولیں",
            voiceCancel: "منسوخ کریں",
            voiceError: "آواز پہچانی نہیں گئی",
            unitsInStock: "اکائیاں اسٹاک میں",
            editProduct: "پروڈکٹ میں ترمیم کریں",
            deleteConfirm: "کیا آپ واقعی اس پروڈکٹ کو حذف کرنا چاہتے ہیں؟",
            productDeleted: "پروڈکٹ حذف کر دی گئی",
            productUpdated: "پروڈکٹ اپڈیٹ ہو گئی"
        },

        // orders.html translations
        orders: {
            ordersTitle: "میرے آرڈرز",
            all: "سب",
            pending: "زیر التواء",
            processing: "عمل میں",
            delivered: "ڈلیور شدہ",
            noOrders: "کوئی آرڈر نہیں ملا",
            startShopping: "خریداری شروع کریں",
            track: "آرڈر ٹریک کریں",
            total: "کل",
            home: "گھر",
            map: "نقشہ",
            cart: "کارٹ",
            profile: "پروفائل",
            micLabel: "آواز",
            voiceListening: "سن رہا ہوں... اب بولیں",
            voiceCancel: "منسوخ کریں",
            voiceError: "آواز پہچانی نہیں گئی",
            orderId: "آرڈر آئی ڈی",
            orderDate: "آرڈر کی تاریخ",
            trackingInfo: "ٹریکنگ کی معلومات"
        },

        // order-success.html translations
        orderSuccess: {
            success: "آرڈر کامیابی سے دیا گیا!",
            thankYou: "فارم ٹو ہوم کے ساتھ خریداری کے لیے شکریہ",
            delivery: "متوقع ڈیلیوری: 2-3 کاروباری دن",
            track: "آرڈر ٹریک کریں",
            continue: "خریداری جاری رکھیں",
            orderId: "آرڈر آئی ڈی",
            shareOrder: "آرڈر شیئر کریں",
            downloadInvoice: "انوائس ڈاؤن لوڈ کریں"
        },

        // payment.html translations
        payment: {
            paymentTitle: "محفوظ ادائیگی",
            upi: "یو پی آئی",
            upiDesc: "گوگل پے، فون پے، پے ٹی ایم",
            card: "کریڈٹ/ڈیبٹ کارڈ",
            cardDesc: "ویزا، ماسٹر کارڈ، روپے",
            netbanking: "نیٹ بینکنگ",
            netbankingDesc: "تمام بڑے بینک",
            cod: "کیش آن ڈیلیوری",
            codDesc: "وصول کرنے پر ادائیگی کریں",
            payNow: "ابھی ادائیگی کریں",
            secure: "محفوظ ادائیگی",
            razorpay: "ریزرپے انٹیگریشن تیار",
            apiComment: "// TODO: ریزرپے ادائیگی گیٹ وے شروع کریں",
            selectMethod: "براہ کرم ادائیگی کا طریقہ منتخب کریں",
            paymentSuccess: "ادائیگی کامیاب!",
            redirecting: "ری ڈائریکٹ ہو رہا ہے..."
        },

        // product-details.html translations
        productDetails: {
            addToCart: "کارٹ میں شامل کریں",
            quantity: "مقدار",
            farmer: "کسان",
            organic: "نامیاتی",
            locallySourced: "مقامی طور پر حاصل کردہ، تازہ فصل",
            addedToCart: "کارٹ میں شامل کر دیا گیا!",
            inStock: "اسٹاک میں موجود",
            outOfStock: "اسٹاک ختم",
            description: "تفصیل",
            reviews: "جائزے",
            relatedProducts: "متعلقہ مصنوعات"
        },

        // profile.html translations
        profile: {
            walletLabel: "والٹ بیلنس",
            ordersLabel: "آرڈرز",
            productsLabel: "پروڈکٹس",
            languageLabel: "زبان منتخب کریں",
            themeLabel: "ڈارک موڈ",
            myOrdersLabel: "میرے آرڈرز",
            viewHistoryLabel: "آرڈر کی تاریخ دیکھیں",
            addProductLabel: "پروڈکٹ شامل کریں",
            sellProduceLabel: "اپنی پیداوار بیچیں",
            myProductsLabel: "میری پروڈکٹس",
            manageProductsLabel: "اپنی فہرست کا نظم کریں",
            nearbyFarmersLabel: "قریبی کسان",
            findFarmersLabel: "مقامی کسان تلاش کریں",
            logoutLabel: "لاگ آؤٹ",
            home: "گھر",
            map: "نقشہ",
            cart: "کارٹ",
            profile: "پروفائل",
            micLabel: "آواز",
            guestUser: "مہمان صارف",
            consumer: "صارف",
            farmer: "کسان",
            logoutConfirm: "کیا آپ واقعی لاگ آؤٹ کرنا چاہتے ہیں؟",
            loggedOut: "کامیابی سے لاگ آؤٹ ہو گئے"
        },

        // signup.html translations
        signup: {
            create: "اکاؤنٹ بنائیں",
            subtitle: "کھیت سے میز تک انقلاب میں شامل ہوں",
            namePlaceholder: "پورا نام",
            emailPlaceholder: "ای میل ایڈریس",
            phonePlaceholder: "فون نمبر",
            passwordPlaceholder: "پاس ورڈ",
            confirmPlaceholder: "پاس ورڈ کی تصدیق کریں",
            consumer: "صارف",
            farmer: "کسان",
            signup: "سائن اپ",
            haveAccount: "پہلے سے اکاؤنٹ ہے؟",
            login: "لاگ ان",
            theme: "ڈارک",
            fillAllFields: "براہ کرم تمام فیلڈز بھریں",
            passwordMismatch: "پاس ورڈ مماثل نہیں ہیں",
            accountCreated: "اکاؤنٹ کامیابی سے بن گیا!"
        }
    };

    // ============================================
    // HELPER FUNCTIONS
    // ============================================

    // Get current page name from URL
    function getCurrentPage() {
        const path = window.location.pathname;
        let page = path.split('/').pop().split('.')[0];
        if (page === '' || page === 'index') page = 'index';
        return page;
    }

    // Get translations for current page
    function getPageTranslations() {
        const page = getCurrentPage();
        const t = urduTranslations[page] || {};
        return { ...urduTranslations.common, ...t };
    }

    // Add Urdu option to all language selectors
    function addUrduToSelectors() {
        const selectors = document.querySelectorAll('#languageSelect');
        selectors.forEach(select => {
            let urduExists = false;
            for (let i = 0; i < select.options.length; i++) {
                if (select.options[i].value === 'ur') {
                    urduExists = true;
                    break;
                }
            }
            if (!urduExists) {
                const option = document.createElement('option');
                option.value = 'ur';
                option.textContent = 'اردو';
                select.appendChild(option);
            }
        });
    }

    // Apply Urdu translations to the page
    function applyUrduTranslations() {
        const page = getCurrentPage();
        const t = getPageTranslations();

        // Common elements across all pages
        // Search input
        const searchInput = document.getElementById('searchInput');
        if (searchInput && t.searchPlaceholder) {
            searchInput.placeholder = t.searchPlaceholder;
        }

        // Bottom navigation
        const navElements = {
            homeNav: t.home,
            mapNav: t.map,
            cartNav: t.cart,
            profileNav: t.profile,
            micNavLabel: t.micLabel || t.voice
        };
        for (const [id, text] of Object.entries(navElements)) {
            const element = document.getElementById(id);
            if (element && text) element.textContent = text;
        }

        // Weather card
        const weatherCondition = document.getElementById('weatherCondition');
        if (weatherCondition && t.weather) weatherCondition.textContent = t.weather;
        
        const locationSpan = document.getElementById('location');
        if (locationSpan && t.location) locationSpan.textContent = t.location;

        // Cart count badge is numeric, no translation needed

        // Page-specific translations
        switch(page) {
            case 'home':
                applyHomeTranslations(t);
                break;
            case 'add-product':
                applyAddProductTranslations(t);
                break;
            case 'cart':
                applyCartTranslations(t);
                break;
            case 'checkout':
                applyCheckoutTranslations(t);
                break;
            case 'edit-profile':
                applyEditProfileTranslations(t);
                break;
            case 'farmers':
                applyFarmersTranslations(t);
                break;
            case 'index':
                applyIndexTranslations(t);
                break;
            case 'login':
                applyLoginTranslations(t);
                break;
            case 'my-products':
                applyMyProductsTranslations(t);
                break;
            case 'orders':
                applyOrdersTranslations(t);
                break;
            case 'order-success':
                applyOrderSuccessTranslations(t);
                break;
            case 'payment':
                applyPaymentTranslations(t);
                break;
            case 'product-details':
                applyProductDetailsTranslations(t);
                break;
            case 'profile':
                applyProfileTranslations(t);
                break;
            case 'signup':
                applySignupTranslations(t);
                break;
        }

        // Update all "Add to Cart" buttons
        document.querySelectorAll('.add-cart-btn, .add-to-cart-btn').forEach(btn => {
            if (t.addToCart && btn.textContent.trim().includes('Add') || btn.textContent.trim().includes('Cart')) {
                btn.innerHTML = `<i class="fas fa-shopping-cart"></i> ${t.addToCart}`;
            }
        });
    }

    // Page-specific translation functions
    function applyHomeTranslations(t) {
        const elements = {
            farmerLabel: t.farmer,
            consumerLabel: t.consumer,
            homeNav: t.home,
            mapNav: t.map,
            cartNav: t.cart,
            profileNav: t.profile,
            micNavLabel: t.micLabel
        };
        for (const [id, text] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        }
    }

    function applyAddProductTranslations(t) {
        const elements = {
            pageTitle: t.pageTitle,
            imageLabel: t.imageLabel,
            nameLabel: t.nameLabel,
            priceLabel: t.priceLabel,
            unitLabel: t.unitLabel,
            categoryLabel: t.categoryLabel,
            stockLabel: t.stockLabel,
            publishBtn: t.publish
        };
        for (const [id, text] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        }
    }

    function applyCartTranslations(t) {
        const cartTitle = document.getElementById('cartTitle');
        if (cartTitle && t.cartTitle) cartTitle.textContent = t.cartTitle;
        
        // Re-render cart to update button texts
        if (typeof window.loadCart === 'function') {
            window.loadCart();
        }
    }

    function applyCheckoutTranslations(t) {
        const elements = {
            addressTitle: t.addressTitle,
            paymentTitle: t.paymentTitle,
            summaryTitle: t.summaryTitle,
            addAddressText: t.addAddress,
            placeOrderText: t.placeOrder
        };
        for (const [id, text] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        }
        
        // Update payment method labels
        const codLabel = document.querySelector('[data-method="cod"] strong');
        if (codLabel && t.cod) codLabel.textContent = t.cod;
    }

    function applyEditProfileTranslations(t) {
        const elements = {
            pageTitle: t.pageTitle,
            nameLabel: t.name,
            emailLabel: t.email,
            phoneLabel: t.phone,
            addressLabel: t.address,
            cityLabel: t.city,
            roleLabel: t.role,
            saveBtn: t.save,
            consumerOption: t.consumer,
            farmerOption: t.farmer
        };
        for (const [id, text] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        }
    }

    function applyFarmersTranslations(t) {
        const elements = {
            homeNav: t.home,
            mapNav: t.map,
            cartNav: t.cart,
            profileNav: t.profile,
            micNavLabel: t.micLabel
        };
        for (const [id, text] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        }
    }

    function applyIndexTranslations(t) {
        const tagline = document.getElementById('splashTagline');
        if (tagline && t.tagline) tagline.textContent = t.tagline;
    }

    function applyLoginTranslations(t) {
        const elements = {
            welcomeTitle: t.welcome,
            loginSubtitle: t.subtitle,
            loginEmail: { attr: 'placeholder', value: t.emailPlaceholder },
            loginPassword: { attr: 'placeholder', value: t.passwordPlaceholder },
            rememberText: t.remember,
            forgotText: t.forgot,
            loginBtnText: t.login,
            orText: t.or,
            noAccountText: t.noAccount,
            signupLinkText: t.signup,
            themeText: t.theme
        };
        for (const [id, val] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el) {
                if (typeof val === 'string') el.textContent = val;
                else if (val.attr && val.value) el[val.attr] = val.value;
            }
        }
    }

    function applyMyProductsTranslations(t) {
        const pageTitle = document.getElementById('pageTitle');
        if (pageTitle && t.pageTitle) pageTitle.textContent = t.pageTitle;
        
        const elements = {
            homeNav: t.home,
            mapNav: t.map,
            cartNav: t.cart,
            profileNav: t.profile,
            micNavLabel: t.micLabel
        };
        for (const [id, text] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        }
    }

    function applyOrdersTranslations(t) {
        const ordersTitle = document.getElementById('ordersTitle');
        if (ordersTitle && t.ordersTitle) ordersTitle.textContent = t.ordersTitle;
        
        const tabButtons = {
            allTab: t.all,
            pendingTab: t.pending,
            processingTab: t.processing,
            deliveredTab: t.delivered
        };
        for (const [id, text] of Object.entries(tabButtons)) {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        }
        
        const elements = {
            homeNav: t.home,
            mapNav: t.map,
            cartNav: t.cart,
            profileNav: t.profile,
            micNavLabel: t.micLabel
        };
        for (const [id, text] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        }
    }

    function applyOrderSuccessTranslations(t) {
        const elements = {
            successTitle: t.success,
            thankYouMsg: t.thankYou,
            deliveryMsg: t.delivery,
            trackBtn: t.track,
            continueBtn: t.continue
        };
        for (const [id, text] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        }
    }

    function applyPaymentTranslations(t) {
        const paymentTitle = document.getElementById('paymentTitle');
        if (paymentTitle && t.paymentTitle) paymentTitle.textContent = t.paymentTitle;
        
        const payNowText = document.getElementById('payNowText');
        if (payNowText && t.payNow) payNowText.textContent = t.payNow;
        
        const secureText = document.getElementById('secureText');
        if (secureText && t.secure) secureText.textContent = t.secure;
        
        const razorpayText = document.getElementById('razorpayText');
        if (razorpayText && t.razorpay) razorpayText.textContent = t.razorpay;
        
        const apiComment = document.getElementById('apiComment');
        if (apiComment && t.apiComment) apiComment.textContent = t.apiComment;
    }

    function applyProductDetailsTranslations(t) {
        const addToCartBtn = document.getElementById('addToCartBtn');
        if (addToCartBtn && t.addToCart) addToCartBtn.textContent = t.addToCart;
    }

    function applyProfileTranslations(t) {
        const elements = {
            walletLabel: t.walletLabel,
            ordersLabel: t.ordersLabel,
            productsLabel: t.productsLabel,
            languageLabel: t.languageLabel,
            themeLabel: t.themeLabel,
            myOrdersLabel: t.myOrdersLabel,
            viewHistoryLabel: t.viewHistoryLabel,
            addProductLabel: t.addProductLabel,
            sellProduceLabel: t.sellProduceLabel,
            myProductsLabel: t.myProductsLabel,
            manageProductsLabel: t.manageProductsLabel,
            nearbyFarmersLabel: t.nearbyFarmersLabel,
            findFarmersLabel: t.findFarmersLabel,
            logoutLabel: t.logoutLabel,
            homeNav: t.home,
            mapNav: t.map,
            cartNav: t.cart,
            profileNav: t.profile,
            micNavLabel: t.micLabel
        };
        for (const [id, text] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el && text) el.textContent = text;
        }
    }

    function applySignupTranslations(t) {
        const elements = {
            createTitle: t.create,
            createSubtitle: t.subtitle,
            fullName: { attr: 'placeholder', value: t.namePlaceholder },
            signupEmail: { attr: 'placeholder', value: t.emailPlaceholder },
            phone: { attr: 'placeholder', value: t.phonePlaceholder },
            signupPassword: { attr: 'placeholder', value: t.passwordPlaceholder },
            confirmPassword: { attr: 'placeholder', value: t.confirmPlaceholder },
            consumerText: t.consumer,
            farmerText: t.farmer,
            signupBtnText: t.signup,
            haveAccountText: t.haveAccount,
            loginLinkText: t.login,
            themeText: t.theme
        };
        for (const [id, val] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el) {
                if (typeof val === 'string') el.textContent = val;
                else if (val.attr && val.value) el[val.attr] = val.value;
            }
        }
    }

    // ============================================
    // SPEECH RECOGNITION LANGUAGE UPDATE
    // ============================================

    function updateSpeechLanguage() {
        // Override the getSpeechLanguage function if it exists
        if (typeof window.getSpeechLanguage === 'function') {
            const originalFunc = window.getSpeechLanguage;
            window.getSpeechLanguage = function() {
                if (currentLang === 'ur') return 'ur-PK';
                return originalFunc();
            };
        }
        
        // Update recognition language if recognition exists
        if (window.recognition && window.currentLang === 'ur') {
            window.recognition.lang = 'ur-PK';
        }
    }

    // ============================================
    // MAIN INITIALIZATION
    // ============================================

    let currentLang = localStorage.getItem('language') || 'en';

    // Function to set Urdu as active language
    function setUrduLanguage() {
        localStorage.setItem('language', 'ur');
        currentLang = 'ur';
        
        // Update global currentLang if exists
        if (typeof window.currentLang !== 'undefined') {
            window.currentLang = 'ur';
        }
        
        // Apply translations
        applyUrduTranslations();
        updateSpeechLanguage();
        
        // Dispatch event for other scripts
        const event = new CustomEvent('languageChanged', { detail: { language: 'ur' } });
        window.dispatchEvent(event);
    }

    // Listen for language selector changes
    function initLanguageListener() {
        document.addEventListener('change', function(e) {
            if (e.target && e.target.id === 'languageSelect') {
                if (e.target.value === 'ur') {
                    setUrduLanguage();
                }
            }
        });
    }

    // Observe DOM for dynamically added language selectors
    function observeDOM() {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    addUrduToSelectors();
                }
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    // Initialize everything
    function initUrduSupport() {
        addUrduToSelectors();
        initLanguageListener();
        observeDOM();
        updateSpeechLanguage();
        
        // Apply Urdu if it's the current language
        if (localStorage.getItem('language') === 'ur') {
            setUrduLanguage();
        }
        
        console.log('Urdu language support initialized');
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initUrduSupport);
    } else {
        initUrduSupport();
    }

    // Expose functions globally
    window.urduTranslations = urduTranslations;
    window.applyUrduTranslations = applyUrduTranslations;
    window.setUrduLanguage = setUrduLanguage;
})();