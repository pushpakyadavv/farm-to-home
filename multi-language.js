// multi-language.js
// Farm To Home - Complete Multi-Language Support for All Pages
// Supports: English, Hindi, Marathi, Tamil, Gujarati, Urdu
// Include this file in all HTML pages

(function() {
    'use strict';

    // ============================================
    // COMPLETE TRANSLATIONS FOR ALL LANGUAGES
    // ============================================
    
    const translations = {
        // ENGLISH
        en: {
            // Common
            home: "Home",
            map: "Map",
            cart: "Cart",
            profile: "Profile",
            voice: "Voice",
            searchPlaceholder: "Search fresh produce...",
            addToCart: "Add to Cart",
            noResults: "No products found for",
            voiceSearched: "Searched for",
            voiceListening: "Listening... Speak now",
            voiceCancel: "Cancel",
            voiceError: "Voice not recognized",
            voiceNotSupported: "Voice search not supported",
            weather: "Sunny",
            location: "New Delhi",
            farmer: "👨‍🌾 Farmer",
            consumer: "👨 Consumer",
            organic: "Organic",
            quantity: "Qty",
            total: "Total",
            subtotal: "Subtotal",
            delivery: "Delivery Charges",
            free: "FREE",
            checkout: "Checkout",
            cancel: "Cancel",
            confirm: "Confirm",
            save: "Save Changes",
            delete: "Delete",
            edit: "Edit",
            view: "View",
            loading: "Loading...",
            success: "Success!",
            error: "Error!",
            warning: "Warning!",
            allCategories: "All",
            vegetables: "Vegetables",
            fruits: "Fruits",
            dairy: "Dairy",
            
            // home.html
            homePage: { micLabel: "Voice" },
            
            // add-product.html
            addProduct: {
                pageTitle: "Add New Product",
                imageLabel: "Product Image",
                nameLabel: "Product Name",
                priceLabel: "Price (₹)",
                unitLabel: "Unit",
                categoryLabel: "Category",
                stockLabel: "Stock Quantity",
                publish: "Publish Product",
                uploadImage: "Upload Image",
                selectUnit: "Select Unit",
                kilogram: "Kilogram (kg)",
                dozen: "Dozen",
                piece: "Piece",
                fillRequired: "Please fill all required fields",
                productListed: "Product listed successfully!"
            },
            
            // cart.html
            cart: {
                cartTitle: "My Cart",
                emptyTitle: "Your cart is empty",
                emptyMsg: "Add some fresh produce",
                browseBtn: "Browse Products",
                subtotal: "Subtotal",
                delivery: "Delivery Charges",
                total: "Total",
                checkout: "Proceed to Checkout",
                free: "FREE",
                itemRemoved: "Item removed",
                updateCart: "Update Cart"
            },
            
            // checkout.html
            checkout: {
                addressTitle: "Delivery Address",
                paymentTitle: "Payment Method",
                summaryTitle: "Order Summary",
                addAddress: "Add New Address",
                placeOrder: "Place Order",
                cod: "Cash on Delivery",
                card: "Credit/Debit Card",
                upi: "UPI",
                netbanking: "Net Banking",
                selectAddress: "Please select address",
                selectPayment: "Please select payment method",
                orderPlaced: "Order placed successfully!",
                fullName: "Full Name",
                street: "Street Address",
                city: "City",
                pincode: "PIN Code",
                phone: "Phone Number"
            },
            
            // edit-profile.html
            editProfile: {
                pageTitle: "Edit Profile",
                name: "Full Name",
                email: "Email Address",
                phone: "Phone Number",
                address: "Address",
                city: "City",
                role: "Role",
                consumer: "Consumer",
                farmer: "Farmer",
                save: "Save Changes",
                changePhoto: "Change Photo",
                profileUpdated: "Profile updated!",
                back: "Back"
            },
            
            // farmers.html
            farmers: {
                nearbyFarmers: "Nearby Farmers",
                kmAway: "km away",
                reviews: "reviews",
                viewFarmer: "View",
                you: "You",
                farmerLocation: "Farmer Location"
            },
            
            // index.html
            index: {
                tagline: "Fresh from farm, direct to you",
                loading: "Loading..."
            },
            
            // login.html
            login: {
                welcome: "Welcome Back",
                subtitle: "Login to your Farm To Home account",
                emailPlaceholder: "Email address",
                passwordPlaceholder: "Password",
                remember: "Remember me",
                forgot: "Forgot Password?",
                login: "Login",
                or: "Or login with",
                noAccount: "Don't have an account?",
                signup: "Sign up",
                theme: "Dark",
                enterCredentials: "Please enter email and password",
                loginSuccess: "Login successful!",
                googleLogin: "Google",
                facebookLogin: "Facebook",
                appleLogin: "Apple"
            },
            
            // my-products.html
            myProducts: {
                pageTitle: "My Products",
                noProducts: "No products listed yet",
                addProducts: "Click + to add your first product",
                unitsInStock: "units in stock",
                editProduct: "Edit Product",
                deleteConfirm: "Are you sure you want to delete this product?",
                productDeleted: "Product deleted successfully",
                productUpdated: "Product updated successfully"
            },
            
            // orders.html
            orders: {
                ordersTitle: "My Orders",
                all: "All",
                pending: "Pending",
                processing: "Processing",
                delivered: "Delivered",
                noOrders: "No orders found",
                startShopping: "Start Shopping",
                track: "Track Order",
                orderId: "Order ID",
                orderDate: "Order Date",
                trackingInfo: "Tracking Information"
            },
            
            // order-success.html
            orderSuccess: {
                success: "Order Placed Successfully!",
                thankYou: "Thank you for shopping with Farm To Home",
                delivery: "Estimated delivery: 2-3 business days",
                track: "Track Order",
                continue: "Continue Shopping",
                orderId: "Order ID",
                shareOrder: "Share Order",
                downloadInvoice: "Download Invoice"
            },
            
            // payment.html
            payment: {
                paymentTitle: "Secure Payment",
                upi: "UPI",
                upiDesc: "Google Pay, PhonePe, Paytm",
                card: "Credit/Debit Card",
                cardDesc: "Visa, Mastercard, RuPay",
                netbanking: "Net Banking",
                netbankingDesc: "All major banks",
                cod: "Cash on Delivery",
                codDesc: "Pay when you receive",
                payNow: "Pay Now",
                secure: "Secure payment",
                razorpay: "Razorpay Integration Ready",
                apiComment: "// TODO: Initialize Razorpay payment gateway",
                selectMethod: "Please select payment method",
                paymentSuccess: "Payment successful!",
                redirecting: "Redirecting..."
            },
            
            // product-details.html
            productDetails: {
                addToCart: "Add to Cart",
                quantity: "Quantity",
                farmer: "Farmer",
                organic: "Organic",
                locallySourced: "Locally sourced, fresh harvest",
                addedToCart: "added to cart!",
                inStock: "In Stock",
                outOfStock: "Out of Stock",
                description: "Description",
                reviews: "Reviews",
                relatedProducts: "Related Products"
            },
            
            // profile.html
            profile: {
                walletLabel: "Wallet Balance",
                ordersLabel: "Orders",
                productsLabel: "Products",
                languageLabel: "Select Language",
                themeLabel: "Dark Mode",
                myOrdersLabel: "My Orders",
                viewHistoryLabel: "View order history",
                addProductLabel: "Add Product",
                sellProduceLabel: "Sell your produce",
                myProductsLabel: "My Products",
                manageProductsLabel: "Manage your listings",
                nearbyFarmersLabel: "Nearby Farmers",
                findFarmersLabel: "Find local farmers",
                logoutLabel: "Logout",
                guestUser: "Guest User",
                consumer: "Consumer",
                farmer: "Farmer",
                logoutConfirm: "Are you sure you want to logout?",
                loggedOut: "Logged out successfully"
            },
            
            // signup.html
            signup: {
                create: "Create Account",
                subtitle: "Join the farm-to-table revolution",
                namePlaceholder: "Full Name",
                emailPlaceholder: "Email address",
                phonePlaceholder: "Phone Number",
                passwordPlaceholder: "Password",
                confirmPlaceholder: "Confirm Password",
                consumer: "Consumer",
                farmer: "Farmer",
                signup: "Sign Up",
                haveAccount: "Already have an account?",
                login: "Login",
                theme: "Dark",
                fillAllFields: "Please fill all fields",
                passwordMismatch: "Passwords do not match",
                accountCreated: "Account created successfully!"
            }
        },

        // HINDI
        hi: {
            // Common
            home: "होम",
            map: "नक्शा",
            cart: "कार्ट",
            profile: "प्रोफाइल",
            voice: "आवाज",
            searchPlaceholder: "ताज़ा उपज खोजें...",
            addToCart: "कार्ट में जोड़ें",
            noResults: "के लिए कोई उत्पाद नहीं मिला",
            voiceSearched: "खोजा गया",
            voiceListening: "सुन रहा हूँ... अब बोलें",
            voiceCancel: "रद्द करें",
            voiceError: "आवाज़ पहचान नहीं आई",
            voiceNotSupported: "वॉयस सर्च समर्थित नहीं",
            weather: "धूप",
            location: "नई दिल्ली",
            farmer: "👨‍🌾 किसान",
            consumer: "👨 उपभोक्ता",
            organic: "जैविक",
            quantity: "मात्रा",
            total: "कुल",
            subtotal: "उप-योग",
            delivery: "डिलीवरी शुल्क",
            free: "मुफ्त",
            checkout: "चेकआउट",
            cancel: "रद्द करें",
            confirm: "पुष्टि करें",
            save: "सहेजें",
            delete: "हटाएं",
            edit: "संपादित करें",
            view: "देखें",
            loading: "लोड हो रहा है...",
            success: "सफल!",
            error: "त्रुटि!",
            warning: "चेतावनी!",
            allCategories: "सभी",
            vegetables: "सब्जियाँ",
            fruits: "फल",
            dairy: "डेयरी",
            
            addProduct: {
                pageTitle: "नया उत्पाद जोड़ें",
                imageLabel: "उत्पाद छवि",
                nameLabel: "उत्पाद का नाम",
                priceLabel: "मूल्य (₹)",
                unitLabel: "इकाई",
                categoryLabel: "श्रेणी",
                stockLabel: "स्टॉक मात्रा",
                publish: "उत्पाद प्रकाशित करें",
                uploadImage: "छवि अपलोड करें",
                selectUnit: "इकाई चुनें",
                kilogram: "किलोग्राम (किग्रा)",
                dozen: "दर्जन",
                piece: "टुकड़ा",
                fillRequired: "कृपया सभी आवश्यक फ़ील्ड भरें",
                productListed: "उत्पाद सफलतापूर्वक सूचीबद्ध हुआ!"
            },
            
            cart: {
                cartTitle: "मेरा कार्ट",
                emptyTitle: "आपका कार्ट खाली है",
                emptyMsg: "कुछ ताज़ा उपज जोड़ें",
                browseBtn: "उत्पाद ब्राउज़ करें",
                subtotal: "उप-योग",
                delivery: "डिलीवरी शुल्क",
                total: "कुल",
                checkout: "चेकआउट पर जाएं",
                free: "मुफ्त",
                itemRemoved: "आइटम हटा दिया गया",
                updateCart: "कार्ट अपडेट करें"
            },
            
            checkout: {
                addressTitle: "डिलीवरी पता",
                paymentTitle: "भुगतान का तरीका",
                summaryTitle: "ऑर्डर सारांश",
                addAddress: "नया पता जोड़ें",
                placeOrder: "ऑर्डर करें",
                cod: "कैश ऑन डिलीवरी",
                card: "क्रेडिट/डेबिट कार्ड",
                upi: "यूपीआई",
                netbanking: "नेट बैंकिंग",
                selectAddress: "कृपया पता चुनें",
                selectPayment: "कृपया भुगतान विधि चुनें",
                orderPlaced: "ऑर्डर सफलतापूर्वक दिया गया!",
                fullName: "पूरा नाम",
                street: "सड़क का पता",
                city: "शहर",
                pincode: "पिन कोड",
                phone: "फोन नंबर"
            },
            
            editProfile: {
                pageTitle: "प्रोफाइल संपादित करें",
                name: "पूरा नाम",
                email: "ईमेल पता",
                phone: "फोन नंबर",
                address: "पता",
                city: "शहर",
                role: "भूमिका",
                consumer: "उपभोक्ता",
                farmer: "किसान",
                save: "बदलाव सहेजें",
                changePhoto: "फोटो बदलें",
                profileUpdated: "प्रोफाइल अपडेट हुआ!",
                back: "वापस"
            },
            
            farmers: {
                nearbyFarmers: "आस-पास के किसान",
                kmAway: "किमी दूर",
                reviews: "समीक्षाएँ",
                viewFarmer: "देखें",
                you: "आप",
                farmerLocation: "किसान का स्थान"
            },
            
            index: {
                tagline: "खेत से सीधा आपके घर",
                loading: "लोड हो रहा है..."
            },
            
            login: {
                welcome: "वापसी पर स्वागत है",
                subtitle: "अपने Farm To Home खाते में लॉगिन करें",
                emailPlaceholder: "ईमेल पता",
                passwordPlaceholder: "पासवर्ड",
                remember: "मुझे याद रखें",
                forgot: "पासवर्ड भूल गए?",
                login: "लॉगिन",
                or: "या लॉगिन करें",
                noAccount: "खाता नहीं है?",
                signup: "साइन अप",
                theme: "डार्क",
                enterCredentials: "कृपया ईमेल और पासवर्ड दर्ज करें",
                loginSuccess: "लॉगिन सफल!",
                googleLogin: "गूगल",
                facebookLogin: "फेसबुक",
                appleLogin: "एप्पल"
            },
            
            myProducts: {
                pageTitle: "मेरे उत्पाद",
                noProducts: "अभी तक कोई उत्पाद सूचीबद्ध नहीं है",
                addProducts: "अपना पहला उत्पाद जोड़ने के लिए + पर क्लिक करें",
                unitsInStock: "इकाइयाँ स्टॉक में",
                editProduct: "उत्पाद संपादित करें",
                deleteConfirm: "क्या आप वाकई इस उत्पाद को हटाना चाहते हैं?",
                productDeleted: "उत्पाद सफलतापूर्वक हटा दिया गया",
                productUpdated: "उत्पाद सफलतापूर्वक अपडेट हो गया"
            },
            
            orders: {
                ordersTitle: "मेरे ऑर्डर",
                all: "सभी",
                pending: "लंबित",
                processing: "प्रक्रियाधीन",
                delivered: "वितरित",
                noOrders: "कोई ऑर्डर नहीं मिला",
                startShopping: "खरीदारी शुरू करें",
                track: "ऑर्डर ट्रैक करें",
                orderId: "ऑर्डर आईडी",
                orderDate: "ऑर्डर तिथि",
                trackingInfo: "ट्रैकिंग जानकारी"
            },
            
            orderSuccess: {
                success: "ऑर्डर सफलतापूर्वक प्लेस किया गया!",
                thankYou: "Farm To Home के साथ खरीदारी के लिए धन्यवाद",
                delivery: "अनुमानित डिलीवरी: 2-3 व्यावसायिक दिन",
                track: "ऑर्डर ट्रैक करें",
                continue: "खरीदारी जारी रखें",
                orderId: "ऑर्डर आईडी",
                shareOrder: "ऑर्डर शेयर करें",
                downloadInvoice: "इनवॉइस डाउनलोड करें"
            },
            
            payment: {
                paymentTitle: "सुरक्षित भुगतान",
                upi: "यूपीआई",
                upiDesc: "गूगल पे, फोनपे, पेटीएम",
                card: "क्रेडिट/डेबिट कार्ड",
                cardDesc: "वीज़ा, मास्टरकार्ड, रुपे",
                netbanking: "नेट बैंकिंग",
                netbankingDesc: "सभी प्रमुख बैंक",
                cod: "कैश ऑन डिलीवरी",
                codDesc: "प्राप्त होने पर भुगतान करें",
                payNow: "अभी भुगतान करें",
                secure: "सुरक्षित भुगतान",
                razorpay: "रजोरपे इंटीग्रेशन तैयार",
                apiComment: "// TODO: रजोरपे पेमेंट गेटवे शुरू करें",
                selectMethod: "कृपया भुगतान विधि चुनें",
                paymentSuccess: "भुगतान सफल!",
                redirecting: "पुनर्निर्देशित हो रहा है..."
            },
            
            productDetails: {
                addToCart: "कार्ट में जोड़ें",
                quantity: "मात्रा",
                farmer: "किसान",
                organic: "जैविक",
                locallySourced: "स्थानीय स्रोत, ताजी फसल",
                addedToCart: "कार्ट में जोड़ दिया गया!",
                inStock: "स्टॉक में",
                outOfStock: "स्टॉक से बाहर",
                description: "विवरण",
                reviews: "समीक्षाएँ",
                relatedProducts: "संबंधित उत्पाद"
            },
            
            profile: {
                walletLabel: "वॉलेट बैलेंस",
                ordersLabel: "ऑर्डर",
                productsLabel: "उत्पाद",
                languageLabel: "भाषा चुनें",
                themeLabel: "डार्क मोड",
                myOrdersLabel: "मेरे ऑर्डर",
                viewHistoryLabel: "ऑर्डर इतिहास देखें",
                addProductLabel: "उत्पाद जोड़ें",
                sellProduceLabel: "अपनी उपज बेचें",
                myProductsLabel: "मेरे उत्पाद",
                manageProductsLabel: "अपनी लिस्टिंग प्रबंधित करें",
                nearbyFarmersLabel: "आस-पास के किसान",
                findFarmersLabel: "स्थानीय किसान खोजें",
                logoutLabel: "लॉगआउट",
                guestUser: "अतिथि उपयोगकर्ता",
                consumer: "उपभोक्ता",
                farmer: "किसान",
                logoutConfirm: "क्या आप वाकई लॉगआउट करना चाहते हैं?",
                loggedOut: "सफलतापूर्वक लॉगआउट हो गए"
            },
            
            signup: {
                create: "खाता बनाएं",
                subtitle: "खेत से मेज तक क्रांति में शामिल हों",
                namePlaceholder: "पूरा नाम",
                emailPlaceholder: "ईमेल पता",
                phonePlaceholder: "फोन नंबर",
                passwordPlaceholder: "पासवर्ड",
                confirmPlaceholder: "पासवर्ड की पुष्टि करें",
                consumer: "उपभोक्ता",
                farmer: "किसान",
                signup: "साइन अप",
                haveAccount: "पहले से खाता है?",
                login: "लॉगिन",
                theme: "डार्क",
                fillAllFields: "कृपया सभी फ़ील्ड भरें",
                passwordMismatch: "पासवर्ड मेल नहीं खाते",
                accountCreated: "खाता सफलतापूर्वक बन गया!"
            }
        },

        // MARATHI
        mr: {
            common: {
                home: "मुख्यपृष्ठ",
                map: "नकाशा",
                cart: "कार्ट",
                profile: "प्रोफाइल",
                voice: "आवाज",
                searchPlaceholder: "ताजी उत्पादने शोधा...",
                addToCart: "कार्टमध्ये जोडा",
                noResults: "साठी कोणतीही उत्पादने सापडली नाहीत",
                voiceSearched: "शोधले",
                voiceListening: "ऐकतोय... आता बोला",
                voiceCancel: "रद्द करा",
                voiceError: "आवाज ओळखला नाही",
                voiceNotSupported: "व्हॉइस शोध समर्थित नाही",
                weather: "सूर्यप्रकाश",
                location: "नवी दिल्ली",
                farmer: "👨‍🌾 शेतकरी",
                consumer: "👨 ग्राहक",
                organic: "सेंद्रिय",
                quantity: "प्रमाण",
                total: "एकूण",
                subtotal: "उप-एकूण",
                delivery: "डिलिव्हरी शुल्क",
                free: "मोफत",
                checkout: "चेकआउट",
                cancel: "रद्द करा",
                confirm: "पुष्टी करा",
                save: "जतन करा",
                delete: "हटवा",
                edit: "संपादित करा",
                view: "पहा",
                loading: "लोड होत आहे...",
                success: "यशस्वी!",
                error: "त्रुटी!",
                warning: "चेतावणी!",
                allCategories: "सर्व",
                vegetables: "भाज्या",
                fruits: "फळे",
                dairy: "दुग्धजन्य पदार्थ"
            },
            
            addProduct: {
                pageTitle: "नवीन उत्पादन जोडा",
                imageLabel: "उत्पादन प्रतिमा",
                nameLabel: "उत्पादनाचे नाव",
                priceLabel: "किंमत (₹)",
                unitLabel: "एकक",
                categoryLabel: "वर्ग",
                stockLabel: "स्टॉक प्रमाण",
                publish: "उत्पादन प्रकाशित करा"
            },
            
            cart: {
                cartTitle: "माझे कार्ट",
                emptyTitle: "तुमचे कार्ट रिकामे आहे",
                emptyMsg: "काही ताजी उत्पादने जोडा",
                browseBtn: "उत्पादने ब्राउझ करा",
                subtotal: "उप-एकूण",
                delivery: "डिलिव्हरी शुल्क",
                total: "एकूण",
                checkout: "चेकआउट करा",
                free: "मोफत",
                itemRemoved: "आयटम हटविला",
                updateCart: "कार्ट अद्यतनित करा"
            },
            
            checkout: {
                addressTitle: "वितरण पत्ता",
                paymentTitle: "पेमेंट पद्धत",
                summaryTitle: "ऑर्डर सारांश",
                addAddress: "नवीन पत्ता जोडा",
                placeOrder: "ऑर्डर करा",
                cod: "कॅश ऑन डिलिव्हरी",
                card: "क्रेडिट/डेबिट कार्ड",
                upi: "युपीआय",
                netbanking: "नेट बँकिंग",
                selectAddress: "कृपया पत्ता निवडा",
                selectPayment: "कृपया पेमेंट पद्धत निवडा",
                orderPlaced: "ऑर्डर यशस्वीरित्या दिला!",
                fullName: "पूर्ण नाव",
                street: "रस्त्याचा पत्ता",
                city: "शहर",
                pincode: "पिन कोड",
                phone: "फोन नंबर"
            },
            
            editProfile: {
                pageTitle: "प्रोफाइल संपादित करा",
                name: "पूर्ण नाव",
                email: "ईमेल पत्ता",
                phone: "फोन नंबर",
                address: "पत्ता",
                city: "शहर",
                role: "भूमिका",
                consumer: "ग्राहक",
                farmer: "शेतकरी",
                save: "बदल जतन करा",
                changePhoto: "फोटो बदला",
                profileUpdated: "प्रोफाइल अद्यतनित!",
                back: "मागे"
            },
            
            farmers: {
                nearbyFarmers: "जवळील शेतकरी",
                kmAway: "किमी दूर",
                reviews: "पुनरावलोकने",
                viewFarmer: "पहा",
                you: "तुम्ही",
                farmerLocation: "शेतकरी स्थान"
            },
            
            index: {
                tagline: "शेतातून थेट तुमच्यापर्यंत",
                loading: "लोड होत आहे..."
            },
            
            login: {
                welcome: "परत स्वागत आहे",
                subtitle: "तुमच्या Farm To Home खात्यात लॉगिन करा",
                emailPlaceholder: "ईमेल पत्ता",
                passwordPlaceholder: "पासवर्ड",
                remember: "मला लक्षात ठेवा",
                forgot: "पासवर्ड विसरलात?",
                login: "लॉगिन",
                or: "किंवा लॉगिन करा",
                noAccount: "खाते नाही?",
                signup: "साइन अप",
                theme: "गडद",
                enterCredentials: "कृपया ईमेल आणि पासवर्ड प्रविष्ट करा",
                loginSuccess: "लॉगिन यशस्वी!",
                googleLogin: "गूगल",
                facebookLogin: "फेसबुक",
                appleLogin: "अॅपल"
            },
            
            myProducts: {
                pageTitle: "माझी उत्पादने",
                noProducts: "अद्याप कोणतीही उत्पादने सूचीबद्ध नाहीत",
                addProducts: "तुमचे पहिले उत्पादन जोडण्यासाठी + वर क्लिक करा",
                unitsInStock: "एकके स्टॉकमध्ये",
                editProduct: "उत्पादन संपादित करा",
                deleteConfirm: "तुम्हाला खरोखर हे उत्पादन हटवायचे आहे का?",
                productDeleted: "उत्पादन यशस्वीरित्या हटविले",
                productUpdated: "उत्पादन यशस्वीरित्या अद्यतनित केले"
            },
            
            orders: {
                ordersTitle: "माझे ऑर्डर",
                all: "सर्व",
                pending: "प्रलंबित",
                processing: "प्रक्रियेत",
                delivered: "वितरित",
                noOrders: "कोणतेही ऑर्डर सापडले नाहीत",
                startShopping: "खरेदी सुरू करा",
                track: "ऑर्डर ट्रॅक करा",
                orderId: "ऑर्डर आयडी",
                orderDate: "ऑर्डर तारीख",
                trackingInfo: "ट्रॅकिंग माहिती"
            },
            
            orderSuccess: {
                success: "ऑर्डर यशस्वीरित्या प्लेस केला!",
                thankYou: "Farm To Home सोबत खरेदी केल्याबद्दल धन्यवाद",
                delivery: "अंदाजे वितरण: 2-3 व्यावसायिक दिवस",
                track: "ऑर्डर ट्रॅक करा",
                continue: "खरेदी सुरू ठेवा",
                orderId: "ऑर्डर आयडी",
                shareOrder: "ऑर्डर शेअर करा",
                downloadInvoice: "इनवॉइस डाउनलोड करा"
            },
            
            payment: {
                paymentTitle: "सुरक्षित पेमेंट",
                upi: "युपीआय",
                upiDesc: "गूगल पे, फोनपे, पेटीएम",
                card: "क्रेडिट/डेबिट कार्ड",
                cardDesc: "व्हिसा, मास्टरकार्ड, रुपे",
                netbanking: "नेट बँकिंग",
                netbankingDesc: "सर्व प्रमुख बँका",
                cod: "कॅश ऑन डिलिव्हरी",
                codDesc: "प्राप्त झाल्यावर पैसे द्या",
                payNow: "आत्ताच पैसे द्या",
                secure: "सुरक्षित पेमेंट",
                razorpay: "रॅजरपे इंटिग्रेशन तयार",
                apiComment: "// TODO: रॅजरपे पेमेंट गेटवे सुरू करा",
                selectMethod: "कृपया पेमेंट पद्धत निवडा",
                paymentSuccess: "पेमेंट यशस्वी!",
                redirecting: "पुनर्निर्देशित करत आहे..."
            },
            
            productDetails: {
                addToCart: "कार्टमध्ये जोडा",
                quantity: "प्रमाण",
                farmer: "शेतकरी",
                organic: "सेंद्रिय",
                locallySourced: "स्थानिक स्त्रोत, ताजे कापणी",
                addedToCart: "कार्टमध्ये जोडले!",
                inStock: "स्टॉकमध्ये",
                outOfStock: "स्टॉक संपला",
                description: "वर्णन",
                reviews: "पुनरावलोकने",
                relatedProducts: "संबंधित उत्पादने"
            },
            
            profile: {
                walletLabel: "वॉलेट बॅलन्स",
                ordersLabel: "ऑर्डर",
                productsLabel: "उत्पादने",
                languageLabel: "भाषा निवडा",
                themeLabel: "गडद मोड",
                myOrdersLabel: "माझे ऑर्डर",
                viewHistoryLabel: "ऑर्डर इतिहास पहा",
                addProductLabel: "उत्पादन जोडा",
                sellProduceLabel: "तुमचे उत्पादन विका",
                myProductsLabel: "माझी उत्पादने",
                manageProductsLabel: "तुमची यादी व्यवस्थापित करा",
                nearbyFarmersLabel: "जवळील शेतकरी",
                findFarmersLabel: "स्थानिक शेतकरी शोधा",
                logoutLabel: "बाहेर पडा",
                guestUser: "अतिथी वापरकर्ता",
                consumer: "ग्राहक",
                farmer: "शेतकरी",
                logoutConfirm: "तुम्हाला खरोखर लॉगआउट करायचे आहे का?",
                loggedOut: "यशस्वीरित्या लॉगआउट केले"
            },
            
            signup: {
                create: "खाते तयार करा",
                subtitle: "शेत ते टेबल क्रांतीमध्ये सामील व्हा",
                namePlaceholder: "पूर्ण नाव",
                emailPlaceholder: "ईमेल पत्ता",
                phonePlaceholder: "फोन नंबर",
                passwordPlaceholder: "पासवर्ड",
                confirmPlaceholder: "पासवर्डची पुष्टी करा",
                consumer: "ग्राहक",
                farmer: "शेतकरी",
                signup: "साइन अप",
                haveAccount: "आधीपासून खाते आहे?",
                login: "लॉगिन",
                theme: "गडद",
                fillAllFields: "कृपया सर्व फील्ड भरा",
                passwordMismatch: "पासवर्ड जुळत नाहीत",
                accountCreated: "खाते यशस्वीरित्या तयार झाले!"
            }
        },

        // TAMIL
        ta: {
            common: {
                home: "முகப்பு",
                map: "வரைபடம்",
                cart: "வண்டி",
                profile: "சுயவிவரம்",
                voice: "குரல்",
                searchPlaceholder: "புதிய பொருட்களைத் தேடுங்கள்...",
                addToCart: "வண்டியில் சேர்",
                noResults: "க்கான தயாரிப்புகள் எதுவும் கிடைக்கவில்லை",
                voiceSearched: "தேடப்பட்டது",
                voiceListening: "கேட்கிறேன்... இப்போது பேசுங்கள்",
                voiceCancel: "ரத்துசெய்",
                voiceError: "குரலை அடையாளம் காண முடியவில்லை",
                voiceNotSupported: "குரல் தேடல் ஆதரிக்கப்படவில்லை",
                weather: "வெயில்",
                location: "புது டெல்லி",
                farmer: "👨‍🌾 விவசாயி",
                consumer: "👨 நுகர்வோர்",
                organic: "கரிம",
                quantity: "அளவு",
                total: "மொத்தம்",
                subtotal: "துணைத் தொகை",
                delivery: "விநியோகக் கட்டணம்",
                free: "இலவசம்",
                checkout: "செலுத்துதல்",
                cancel: "ரத்துசெய்",
                confirm: "உறுதிப்படுத்து",
                save: "சேமி",
                delete: "நீக்கு",
                edit: "திருத்து",
                view: "பார்",
                loading: "ஏற்றுகிறது...",
                success: "வெற்றி!",
                error: "பிழை!",
                warning: "எச்சரிக்கை!",
                allCategories: "அனைத்தும்",
                vegetables: "காய்கறிகள்",
                fruits: "பழங்கள்",
                dairy: "பால் பொருட்கள்"
            },
            
            addProduct: {
                pageTitle: "புதிய தயாரிப்பைச் சேர்க்கவும்",
                imageLabel: "தயாரிப்பு படம்",
                nameLabel: "தயாரிப்பு பெயர்",
                priceLabel: "விலை (₹)",
                unitLabel: "அலகு",
                categoryLabel: "வகை",
                stockLabel: "இருப்பு அளவு",
                publish: "தயாரிப்பை வெளியிடுக"
            },
            
            cart: {
                cartTitle: "என் வண்டி",
                emptyTitle: "உங்கள் வண்டி காலியாக உள்ளது",
                emptyMsg: "புதிய பொருட்களைச் சேர்க்கவும்",
                browseBtn: "பொருட்களை உலாவுக",
                subtotal: "துணைத் தொகை",
                delivery: "விநியோகக் கட்டணம்",
                total: "மொத்தம்",
                checkout: "செலுத்துதலுக்குச் செல்லுங்கள்",
                free: "இலவசம்",
                itemRemoved: "பொருள் நீக்கப்பட்டது",
                updateCart: "வண்டியைப் புதுப்பிக்கவும்"
            },
            
            checkout: {
                addressTitle: "விநியோக முகவரி",
                paymentTitle: "கட்டண முறை",
                summaryTitle: "ஆர்டர் சுருக்கம்",
                addAddress: "புதிய முகவரியைச் சேர்க்கவும்",
                placeOrder: "ஆர்டரை வைக்கவும்",
                cod: "கேஷ் ஆன் டெலிவரி",
                card: "கிரெடிட்/டெபிட் கார்டு",
                upi: "யுபிஐ",
                netbanking: "நெட் பேங்கிங்",
                selectAddress: "தயவுசெய்து முகவரியைத் தேர்ந்தெடுக்கவும்",
                selectPayment: "தயவுசெய்து கட்டண முறையைத் தேர்ந்தெடுக்கவும்",
                orderPlaced: "ஆர்டர் வெற்றிகரமாக வைக்கப்பட்டது!",
                fullName: "முழு பெயர்",
                street: "தெரு முகவரி",
                city: "நகரம்",
                pincode: "பின் குறியீடு",
                phone: "தொலைபேசி எண்"
            },
            
            editProfile: {
                pageTitle: "சுயவிவரத்தைத் திருத்து",
                name: "முழு பெயர்",
                email: "மின்னஞ்சல் முகவரி",
                phone: "தொலைபேசி எண்",
                address: "முகவரி",
                city: "நகரம்",
                role: "பங்கு",
                consumer: "நுகர்வோர்",
                farmer: "விவசாயி",
                save: "மாற்றங்களைச் சேமி",
                changePhoto: "புகைப்படத்தை மாற்று",
                profileUpdated: "சுயவிவரம் புதுப்பிக்கப்பட்டது!",
                back: "பின்"
            },
            
            farmers: {
                nearbyFarmers: "அருகிலுள்ள விவசாயிகள்",
                kmAway: "கிமீ தொலைவில்",
                reviews: "மதிப்புரைகள்",
                viewFarmer: "பார்",
                you: "நீங்கள்",
                farmerLocation: "விவசாயியின் இருப்பிடம்"
            },
            
            index: {
                tagline: "பண்ணையில் இருந்து நேரடியாக உங்களுக்கு",
                loading: "ஏற்றுகிறது..."
            },
            
            login: {
                welcome: "மீண்டும் வருக",
                subtitle: "உங்கள் Farm To Home கணக்கில் உள்நுழையவும்",
                emailPlaceholder: "மின்னஞ்சல் முகவரி",
                passwordPlaceholder: "கடவுச்சொல்",
                remember: "என்னை நினைவில் கொள்",
                forgot: "கடவுச்சொல் மறந்துவிட்டீர்களா?",
                login: "உள்நுழைக",
                or: "அல்லது உள்நுழைக",
                noAccount: "கணக்கு இல்லையா?",
                signup: "பதிவு செய்க",
                theme: "இருண்ட",
                enterCredentials: "மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடவும்",
                loginSuccess: "உள்நுழைவு வெற்றிகரமாக!",
                googleLogin: "கூகுள்",
                facebookLogin: "பேஸ்புக்",
                appleLogin: "ஆப்பிள்"
            },
            
            myProducts: {
                pageTitle: "என் தயாரிப்புகள்",
                noProducts: "இதுவரை எந்த தயாரிப்புகளும் பட்டியலிடப்படவில்லை",
                addProducts: "உங்கள் முதல் தயாரிப்பைச் சேர்க்க + கிளிக் செய்யவும்",
                unitsInStock: "அலகுகள் இருப்பில்",
                editProduct: "தயாரிப்பைத் திருத்து",
                deleteConfirm: "இந்த தயாரிப்பை நீக்க வேண்டுமா?",
                productDeleted: "தயாரிப்பு வெற்றிகரமாக நீக்கப்பட்டது",
                productUpdated: "தயாரிப்பு வெற்றிகரமாக புதுப்பிக்கப்பட்டது"
            },
            
            orders: {
                ordersTitle: "என் ஆர்டர்கள்",
                all: "அனைத்தும்",
                pending: "நிலுவையில்",
                processing: "செயலாக்கத்தில்",
                delivered: "வழங்கப்பட்டது",
                noOrders: "ஆர்டர்கள் எதுவும் கிடைக்கவில்லை",
                startShopping: "ஷாப்பிங் தொடங்கு",
                track: "ஆர்டரைக் கண்காணி",
                orderId: "ஆர்டர் ஐடி",
                orderDate: "ஆர்டர் தேதி",
                trackingInfo: "கண்காணிப்புத் தகவல்"
            },
            
            orderSuccess: {
                success: "ஆர்டர் வெற்றிகரமாக வைக்கப்பட்டது!",
                thankYou: "Farm To Home உடன் ஷாப்பிங் செய்ததற்கு நன்றி",
                delivery: "மதிப்பிடப்பட்ட விநியோகம்: 2-3 வணிக நாட்கள்",
                track: "ஆர்டரைக் கண்காணி",
                continue: "ஷாப்பிங்கைத் தொடரவும்",
                orderId: "ஆர்டர் ஐடி",
                shareOrder: "ஆர்டரைப் பகிர்",
                downloadInvoice: "இன்வாய்ஸைப் பதிவிறக்கு"
            },
            
            payment: {
                paymentTitle: "பாதுகாப்பான கட்டணம்",
                upi: "யுபிஐ",
                upiDesc: "கூகுள் பே, போன்பே, பேட்டிஎம்",
                card: "கிரெடிட்/டெபிட் கார்டு",
                cardDesc: "விசா, மாஸ்டர்கார்டு, ரூபே",
                netbanking: "நெட் பேங்கிங்",
                netbankingDesc: "அனைத்து முக்கிய வங்கிகள்",
                cod: "கேஷ் ஆன் டெலிவரி",
                codDesc: "பெற்ற பிறகு பணம் செலுத்துங்கள்",
                payNow: "இப்போது செலுத்துங்கள்",
                secure: "பாதுகாப்பான கட்டணம்",
                razorpay: "ரேஸர்பே ஒருங்கிணைப்பு தயார்",
                apiComment: "// TODO: ரேஸர்பே கட்டண நுழைவாயிலைத் தொடங்கவும்",
                selectMethod: "தயவுசெய்து கட்டண முறையைத் தேர்ந்தெடுக்கவும்",
                paymentSuccess: "கட்டணம் வெற்றிகரமாக!",
                redirecting: "மறுவழிப்படுத்துகிறது..."
            },
            
            productDetails: {
                addToCart: "வண்டியில் சேர்",
                quantity: "அளவு",
                farmer: "விவசாயி",
                organic: "கரிம",
                locallySourced: "உள்நாட்டில் பெறப்பட்டது, புதிய அறுவடை",
                addedToCart: "வண்டியில் சேர்க்கப்பட்டது!",
                inStock: "இருப்பில் உள்ளது",
                outOfStock: "இருப்பில் இல்லை",
                description: "விளக்கம்",
                reviews: "மதிப்புரைகள்",
                relatedProducts: "தொடர்புடைய தயாரிப்புகள்"
            },
            
            profile: {
                walletLabel: "பணப்பை இருப்பு",
                ordersLabel: "ஆர்டர்கள்",
                productsLabel: "தயாரிப்புகள்",
                languageLabel: "மொழியைத் தேர்ந்தெடுக்கவும்",
                themeLabel: "இருண்ட முறை",
                myOrdersLabel: "என் ஆர்டர்கள்",
                viewHistoryLabel: "ஆர்டர் வரலாற்றைக் காண்க",
                addProductLabel: "தயாரிப்பைச் சேர்க்கவும்",
                sellProduceLabel: "உங்கள் பொருட்களை விற்கவும்",
                myProductsLabel: "என் தயாரிப்புகள்",
                manageProductsLabel: "உங்கள் பட்டியல்களை நிர்வகிக்கவும்",
                nearbyFarmersLabel: "அருகிலுள்ள விவசாயிகள்",
                findFarmersLabel: "உள்ளூர் விவசாயிகளைக் கண்டறியவும்",
                logoutLabel: "வெளியேறு",
                guestUser: "விருந்தினர் பயனர்",
                consumer: "நுகர்வோர்",
                farmer: "விவசாயி",
                logoutConfirm: "நீங்கள் வெளியேற விரும்புகிறீர்களா?",
                loggedOut: "வெற்றிகரமாக வெளியேறப்பட்டது"
            },
            
            signup: {
                create: "கணக்கை உருவாக்கவும்",
                subtitle: "பண்ணை முதல் மேசை புரட்சியில் சேருங்கள்",
                namePlaceholder: "முழு பெயர்",
                emailPlaceholder: "மின்னஞ்சல் முகவரி",
                phonePlaceholder: "தொலைபேசி எண்",
                passwordPlaceholder: "கடவுச்சொல்",
                confirmPlaceholder: "கடவுச்சொல்லை உறுதிப்படுத்துக",
                consumer: "நுகர்வோர்",
                farmer: "விவசாயி",
                signup: "பதிவு செய்க",
                haveAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
                login: "உள்நுழைக",
                theme: "இருண்ட",
                fillAllFields: "தயவுசெய்து அனைத்து புலங்களையும் நிரப்பவும்",
                passwordMismatch: "கடவுச்சொற்கள் பொருந்தவில்லை",
                accountCreated: "கணக்கு வெற்றிகரமாக உருவாக்கப்பட்டது!"
            }
        },

        // GUJARATI
        gu: {
            common: {
                home: "હોમ",
                map: "નકશો",
                cart: "કાર્ટ",
                profile: "પ્રોફાઇલ",
                voice: "અવાજ",
                searchPlaceholder: "તાજા ઉત્પાદનો શોધો...",
                addToCart: "કાર્ટમાં ઉમેરો",
                noResults: "માટે કોઈ ઉત્પાદનો મળ્યા નથી",
                voiceSearched: "શોધ્યું",
                voiceListening: "સાંભળી રહ્યું છે... હવે બોલો",
                voiceCancel: "રદ કરો",
                voiceError: "અવાજ ઓળખાયો નહીં",
                voiceNotSupported: "વોઇસ સર્ચ સપોર્ટેડ નથી",
                weather: "તડકો",
                location: "નવી દિલ્હી",
                farmer: "👨‍🌾 ખેડૂત",
                consumer: "👨 ઉપભોક્તા",
                organic: "ઓર્ગેનિક",
                quantity: "જથ્થો",
                total: "કુલ",
                subtotal: "ઉપ-કુલ",
                delivery: "ડિલિવરી શુલ્ક",
                free: "મફત",
                checkout: "ચેકઆઉટ",
                cancel: "રદ કરો",
                confirm: "પુષ્ટિ કરો",
                save: "સાચવો",
                delete: "કાઢો",
                edit: "સંપાદિત કરો",
                view: "જુઓ",
                loading: "લોડ થઈ રહ્યું છે...",
                success: "સફળ!",
                error: "ભૂલ!",
                warning: "ચેતવણી!",
                allCategories: "બધા",
                vegetables: "શાકભાજી",
                fruits: "ફળો",
                dairy: "ડેરી"
            },
            
            addProduct: {
                pageTitle: "નવું ઉત્પાદન ઉમેરો",
                imageLabel: "ઉત્પાદન છબી",
                nameLabel: "ઉત્પાદન નામ",
                priceLabel: "કિંમત (₹)",
                unitLabel: "એકમ",
                categoryLabel: "શ્રેણી",
                stockLabel: "સ્ટોક જથ્થો",
                publish: "ઉત્પાદન પ્રકાશિત કરો"
            },
            
            cart: {
                cartTitle: "મારું કાર્ટ",
                emptyTitle: "તમારું કાર્ટ ખાલી છે",
                emptyMsg: "કેટલાક તાજા ઉત્પાદનો ઉમેરો",
                browseBtn: "ઉત્પાદનો બ્રાઉઝ કરો",
                subtotal: "ઉપ-કુલ",
                delivery: "ડિલિવરી શુલ્ક",
                total: "કુલ",
                checkout: "ચેકઆઉટ પર જાઓ",
                free: "મફત",
                itemRemoved: "આઇટમ દૂર કરી",
                updateCart: "કાર્ટ અપડેટ કરો"
            },
            
            checkout: {
                addressTitle: "ડિલિવરી સરનામું",
                paymentTitle: "ચુકવણી પદ્ધતિ",
                summaryTitle: "ઓર્ડર સારાંશ",
                addAddress: "નવું સરનામું ઉમેરો",
                placeOrder: "ઓર્ડર મૂકો",
                cod: "કેશ ઓન ડિલિવરી",
                card: "ક્રેડિટ/ડેબિટ કાર્ડ",
                upi: "યુપીઆઈ",
                netbanking: "નેટ બેંકિંગ",
                selectAddress: "કૃપા કરીને સરનામું પસંદ કરો",
                selectPayment: "કૃપા કરીને ચુકવણી પદ્ધતિ પસંદ કરો",
                orderPlaced: "ઓર્ડર સફળતાપૂર્વક મૂકવામાં આવ્યો!",
                fullName: "પૂરું નામ",
                street: "શેરી સરનામું",
                city: "શહેર",
                pincode: "પીન કોડ",
                phone: "ફોન નંબર"
            },
            
            editProfile: {
                pageTitle: "પ્રોફાઇલ સંપાદિત કરો",
                name: "પૂરું નામ",
                email: "ઇમેઇલ સરનામું",
                phone: "ફોન નંબર",
                address: "સરનામું",
                city: "શહેર",
                role: "ભૂમિકા",
                consumer: "ઉપભોક્તા",
                farmer: "ખેડૂત",
                save: "ફેરફારો સાચવો",
                changePhoto: "ફોટો બદલો",
                profileUpdated: "પ્રોફાઇલ અપડેટ થઈ!",
                back: "પાછા"
            },
            
            farmers: {
                nearbyFarmers: "નજીકના ખેડૂતો",
                kmAway: "કિમી દૂર",
                reviews: "સમીક્ષાઓ",
                viewFarmer: "જુઓ",
                you: "તમે",
                farmerLocation: "ખેડૂત સ્થાન"
            },
            
            index: {
                tagline: "ખેતરમાંથી સીધું તમારા સુધી",
                loading: "લોડ થઈ રહ્યું છે..."
            },
            
            login: {
                welcome: "પાછા સ્વાગત છે",
                subtitle: "તમારા Farm To Home ખાતામાં લોગિન કરો",
                emailPlaceholder: "ઇમેઇલ સરનામું",
                passwordPlaceholder: "પાસવર્ડ",
                remember: "મને યાદ રાખો",
                forgot: "પાસવર્ડ ભૂલી ગયા?",
                login: "લોગિન",
                or: "અથવા લોગિન કરો",
                noAccount: "ખાતું નથી?",
                signup: "સાઇન અપ",
                theme: "ડાર્ક",
                enterCredentials: "કૃપા કરીને ઇમેઇલ અને પાસવર્ડ દાખલ કરો",
                loginSuccess: "લોગિન સફળ!",
                googleLogin: "ગૂગલ",
                facebookLogin: "ફેસબુક",
                appleLogin: "એપલ"
            },
            
            myProducts: {
                pageTitle: "મારા પ્રોડક્ટ્સ",
                noProducts: "હજુ સુધી કોઈ ઉત્પાદનો સૂચિબદ્ધ નથી",
                addProducts: "તમારું પ્રથમ ઉત્પાદન ઉમેરવા માટે + ક્લિક કરો",
                unitsInStock: "એકમો સ્ટોકમાં",
                editProduct: "ઉત્પાદન સંપાદિત કરો",
                deleteConfirm: "શું તમે ખરેખર આ ઉત્પાદન કાઢી નાખવા માંગો છો?",
                productDeleted: "ઉત્પાદન સફળતાપૂર્વક કાઢી નાખ્યું",
                productUpdated: "ઉત્પાદન સફળતાપૂર્વક અપડેટ થયું"
            },
            
            orders: {
                ordersTitle: "મારા ઓર્ડર્સ",
                all: "બધા",
                pending: "બાકી",
                processing: "પ્રક્રિયા હેઠળ",
                delivered: "વિતરિત",
                noOrders: "કોઈ ઓર્ડર મળ્યા નથી",
                startShopping: "શોપિંગ શરૂ કરો",
                track: "ઓર્ડર ટ્રેક કરો",
                orderId: "ઓર્ડર આઈડી",
                orderDate: "ઓર્ડર તારીખ",
                trackingInfo: "ટ્રેકિંગ માહિતી"
            },
            
            orderSuccess: {
                success: "ઓર્ડર સફળતાપૂર્વક મૂકવામાં આવ્યો!",
                thankYou: "Farm To Home સાથે શોપિંગ કરવા બદલ આભાર",
                delivery: "અંદાજિત ડિલિવરી: 2-3 વ્યવસાયિક દિવસો",
                track: "ઓર્ડર ટ્રેક કરો",
                continue: "શોપિંગ ચાલુ રાખો",
                orderId: "ઓર્ડર આઈડી",
                shareOrder: "ઓર્ડર શેર કરો",
                downloadInvoice: "ઇન્વોઇસ ડાઉનલોડ કરો"
            },
            
            payment: {
                paymentTitle: "સુરક્ષિત ચુકવણી",
                upi: "યુપીઆઈ",
                upiDesc: "ગૂગલ પે, ફોનપે, પેટીએમ",
                card: "ક્રેડિટ/ડેબિટ કાર્ડ",
                cardDesc: "વિઝા, માસ્ટરકાર્ડ, રૂપે",
                netbanking: "નેટ બેંકિંગ",
                netbankingDesc: "તમામ મુખ્ય બેંકો",
                cod: "કેશ ઓન ડિલિવરી",
                codDesc: "પ્રાપ્ત થયા પછી ચુકવણી કરો",
                payNow: "હમણાં ચુકવણી કરો",
                secure: "સુરક્ષિત ચુકવણી",
                razorpay: "રેઝરપે ઇન્ટિગ્રેશન તૈયાર",
                apiComment: "// TODO: રેઝરપે પેમેન્ટ ગેટવે શરૂ કરો",
                selectMethod: "કૃપા કરીને ચુકવણી પદ્ધતિ પસંદ કરો",
                paymentSuccess: "ચુકવણી સફળ!",
                redirecting: "રીડાયરેક્ટ થઈ રહ્યું છે..."
            },
            
            productDetails: {
                addToCart: "કાર્ટમાં ઉમેરો",
                quantity: "જથ્થો",
                farmer: "ખેડૂત",
                organic: "ઓર્ગેનિક",
                locallySourced: "સ્થાનિક રીતે મેળવેલ, તાજી લણણી",
                addedToCart: "કાર્ટમાં ઉમેરાયું!",
                inStock: "સ્ટોકમાં છે",
                outOfStock: "સ્ટોક સમાપ્ત",
                description: "વર્ણન",
                reviews: "સમીક્ષાઓ",
                relatedProducts: "સંબંધિત ઉત્પાદનો"
            },
            
            profile: {
                walletLabel: "વૉલેટ બેલેન્સ",
                ordersLabel: "ઓર્ડર્સ",
                productsLabel: "પ્રોડક્ટ્સ",
                languageLabel: "ભાષા પસંદ કરો",
                themeLabel: "ડાર્ક મોડ",
                myOrdersLabel: "મારા ઓર્ડર્સ",
                viewHistoryLabel: "ઓર્ડર ઇતિહાસ જુઓ",
                addProductLabel: "પ્રોડક્ટ ઉમેરો",
                sellProduceLabel: "તમારી ઉપજ વેચો",
                myProductsLabel: "મારા પ્રોડક્ટ્સ",
                manageProductsLabel: "તમારી લિસ્ટિંગ્સ મેનેજ કરો",
                nearbyFarmersLabel: "નજીકના ખેડૂતો",
                findFarmersLabel: "સ્થાનિક ખેડૂતો શોધો",
                logoutLabel: "લૉગઆઉટ",
                guestUser: "મહેમાન વપરાશકર્તા",
                consumer: "ઉપભોક્તા",
                farmer: "ખેડૂત",
                logoutConfirm: "શું તમે ખરેખર લૉગઆઉટ કરવા માંગો છો?",
                loggedOut: "સફળતાપૂર્વક લૉગઆઉટ થયા"
            },
            
            signup: {
                create: "ખાતું બનાવો",
                subtitle: "ખેતર થી ટેબલ ક્રાંતિમાં જોડાઓ",
                namePlaceholder: "પૂરું નામ",
                emailPlaceholder: "ઇમેઇલ સરનામું",
                phonePlaceholder: "ફોન નંબર",
                passwordPlaceholder: "પાસવર્ડ",
                confirmPlaceholder: "પાસવર્ડની ખાતરી કરો",
                consumer: "ઉપભોક્તા",
                farmer: "ખેડૂત",
                signup: "સાઇન અપ",
                haveAccount: "પહેલેથી ખાતું છે?",
                login: "લોગિન",
                theme: "ડાર્ક",
                fillAllFields: "કૃપા કરીને બધા ફીલ્ડ ભરો",
                passwordMismatch: "પાસવર્ડ મેળ ખાતા નથી",
                accountCreated: "ખાતું સફળતાપૂર્વક બનાવવામાં આવ્યું!"
            }
        },

        // URDU
        ur: {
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
                warning: "انتباہ!",
                allCategories: "سب",
                vegetables: "سبزیاں",
                fruits: "پھل",
                dairy: "دودھ کی مصنوعات"
            },
            
            addProduct: {
                pageTitle: "نیا پروڈکٹ شامل کریں",
                imageLabel: "پروڈکٹ کی تصویر",
                nameLabel: "پروڈکٹ کا نام",
                priceLabel: "قیمت (₹)",
                unitLabel: "اکائی",
                categoryLabel: "زمرو",
                stockLabel: "اسٹاک کی مقدار",
                publish: "پروڈکٹ شائع کریں"
            },
            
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
                itemRemoved: "آئٹم حذف کر دی گئی",
                updateCart: "کارٹ اپ ڈیٹ کریں"
            },
            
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
                selectAddress: "براہ کرم ایڈریس منتخب کریں",
                selectPayment: "براہ کرم ادائیگی کا طریقہ منتخب کریں",
                orderPlaced: "آرڈر کامیابی سے دیا گیا!",
                fullName: "مکمل نام",
                street: "گلی کا پتہ",
                city: "شہر",
                pincode: "پن کوڈ",
                phone: "فون نمبر"
            },
            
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
            
            farmers: {
                nearbyFarmers: "قریبی کسان",
                kmAway: "کلومیٹر دور",
                reviews: "جائزے",
                viewFarmer: "دیکھیں",
                you: "آپ",
                farmerLocation: "کسان کا مقام"
            },
            
            index: {
                tagline: "کھیت سے براہ راست آپ تک",
                loading: "لوڈ ہو رہا ہے..."
            },
            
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
            
            myProducts: {
                pageTitle: "میری پروڈکٹس",
                noProducts: "ابھی تک کوئی پروڈکٹ درج نہیں ہے",
                addProducts: "اپنی پہلی پروڈکٹ شامل کرنے کے لیے + پر کلک کریں",
                unitsInStock: "اکائیاں اسٹاک میں",
                editProduct: "پروڈکٹ میں ترمیم کریں",
                deleteConfirm: "کیا آپ واقعی اس پروڈکٹ کو حذف کرنا چاہتے ہیں؟",
                productDeleted: "پروڈکٹ حذف کر دی گئی",
                productUpdated: "پروڈکٹ اپڈیٹ ہو گئی"
            },
            
            orders: {
                ordersTitle: "میرے آرڈرز",
                all: "سب",
                pending: "زیر التواء",
                processing: "عمل میں",
                delivered: "ڈلیور شدہ",
                noOrders: "کوئی آرڈر نہیں ملا",
                startShopping: "خریداری شروع کریں",
                track: "آرڈر ٹریک کریں",
                orderId: "آرڈر آئی ڈی",
                orderDate: "آرڈر کی تاریخ",
                trackingInfo: "ٹریکنگ کی معلومات"
            },
            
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
                guestUser: "مہمان صارف",
                consumer: "صارف",
                farmer: "کسان",
                logoutConfirm: "کیا آپ واقعی لاگ آؤٹ کرنا چاہتے ہیں؟",
                loggedOut: "کامیابی سے لاگ آؤٹ ہو گئے"
            },
            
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
        }
    };

    // ============================================
    // HELPER FUNCTIONS
    // ============================================

    let currentLang = localStorage.getItem('language') || 'en';

    function getCurrentPage() {
        const path = window.location.pathname;
        let page = path.split('/').pop().split('.')[0];
        if (page === '' || page === 'index') page = 'index';
        return page;
    }

    function getPageTranslations() {
        const page = getCurrentPage();
        const langData = translations[currentLang] || translations.en;
        
        // Return appropriate translations based on page
        switch(page) {
            case 'home':
                return { ...langData.common, ...langData.homePage };
            case 'add-product':
                return { ...langData.common, ...langData.addProduct };
            case 'cart':
                return { ...langData.common, ...langData.cart