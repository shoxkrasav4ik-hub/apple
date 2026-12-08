/* ==========================================================================
   APPLE.COM INTERACTIVE CONTROLLER (MEGA-MENU, SEARCH, BAG, MODAL, CAROUSEL)
   ========================================================================== */

$(document).ready(function () {
    // 1. Mega-Menu Data Structure
    const megaMenuData = {
        store: {
            primaryTitle: "Shop",
            primaryLinks: [
                { text: "Shop the Latest", href: "#store-section" },
                { text: "Mac", href: "#macbook-hero" },
                { text: "iPad", href: "#ipad-hero" },
                { text: "iPhone", href: "#iphone16pro-hero" },
                { text: "Apple Watch", href: "#watch-hero" },
                { text: "Accessories", href: "#accessories-card" }
            ],
            secondaryTitle: "Quick Links",
            secondaryLinks: [
                { text: "Find a Store", href: "#store-section" },
                { text: "Order Status", href: "#store-section" },
                { text: "Apple Trade In", href: "#accessories-card" },
                { text: "Financing", href: "#store-section" }
            ]
        },
        mac: {
            primaryTitle: "Explore Mac",
            primaryLinks: [
                { text: "Explore All Mac", href: "#macbook-hero" },
                { text: "MacBook Air", href: "#tvhome-card" },
                { text: "MacBook Pro", href: "#macbook-hero" },
                { text: "iMac", href: "#macbook-hero" },
                { text: "Mac mini", href: "#macbook-hero" },
                { text: "Mac Studio", href: "#macbook-hero" }
            ],
            secondaryTitle: "Shop Mac",
            secondaryLinks: [
                { text: "Shop Mac", href: "#macbook-hero" },
                { text: "Mac Accessories", href: "#accessories-card" },
                { text: "Apple Trade In", href: "#accessories-card" }
            ]
        },
        ipad: {
            primaryTitle: "Explore iPad",
            primaryLinks: [
                { text: "Explore All iPad", href: "#ipad-hero" },
                { text: "iPad Pro", href: "#ipad-hero" },
                { text: "iPad Air", href: "#ipad-hero" },
                { text: "iPad", href: "#ipad-hero" },
                { text: "iPad mini", href: "#ipad-hero" },
                { text: "Apple Pencil", href: "#accessories-card" }
            ],
            secondaryTitle: "Shop iPad",
            secondaryLinks: [
                { text: "Shop iPad", href: "#ipad-hero" },
                { text: "iPad Accessories", href: "#accessories-card" },
                { text: "Apple Trade In", href: "#accessories-card" }
            ]
        },
        iphone: {
            primaryTitle: "Explore iPhone",
            primaryLinks: [
                { text: "Explore All iPhone", href: "#iphone16pro-hero" },
                { text: "iPhone 16 Pro", href: "#iphone16pro-hero" },
                { text: "iPhone 16", href: "#iphone16-hero" },
                { text: "iPhone 15", href: "#iphone16-hero" },
                { text: "iPhone SE", href: "#iphone16-hero" }
            ],
            secondaryTitle: "Shop iPhone",
            secondaryLinks: [
                { text: "Shop iPhone", href: "#iphone16pro-hero" },
                { text: "iPhone Accessories", href: "#accessories-card" },
                { text: "Apple Trade In", href: "#accessories-card" },
                { text: "Carrier Deals at Apple", href: "#store-section" }
            ]
        },
        watch: {
            primaryTitle: "Explore Watch",
            primaryLinks: [
                { text: "Explore All Apple Watch", href: "#watch-hero" },
                { text: "Apple Watch Series 10", href: "#watch-hero" },
                { text: "Apple Watch Ultra 2", href: "#watch-hero" },
                { text: "Apple Watch SE", href: "#watch-hero" },
                { text: "Apple Watch Nike", href: "#watch-hero" }
            ],
            secondaryTitle: "Shop Watch",
            secondaryLinks: [
                { text: "Shop Apple Watch", href: "#watch-hero" },
                { text: "Apple Watch Bands", href: "#accessories-card" },
                { text: "Apple Watch Accessories", href: "#accessories-card" }
            ]
        },
        vision: {
            primaryTitle: "Explore Vision",
            primaryLinks: [
                { text: "Apple Vision Pro", href: "#vision-hero" },
                { text: "Guided Tour", href: "#vision-hero" },
                { text: "Tech Specs", href: "#vision-hero" }
            ],
            secondaryTitle: "Shop Vision",
            secondaryLinks: [
                { text: "Shop Apple Vision Pro", href: "#vision-hero" },
                { text: "Apple Vision Pro Accessories", href: "#accessories-card" },
                { text: "Book a Demo", href: "#vision-hero" }
            ]
        },
        airpods: {
            primaryTitle: "Explore AirPods",
            primaryLinks: [
                { text: "Explore All AirPods", href: "#airpods-hero" },
                { text: "AirPods 4", href: "#airpods-hero" },
                { text: "AirPods Pro 2", href: "#airpods-hero" },
                { text: "AirPods Max", href: "#airpods-hero" }
            ],
            secondaryTitle: "Shop AirPods",
            secondaryLinks: [
                { text: "Shop AirPods", href: "#airpods-hero" },
                { text: "AirPods Accessories", href: "#accessories-card" }
            ]
        },
        tvhome: {
            primaryTitle: "Explore TV & Home",
            primaryLinks: [
                { text: "Explore TV & Home", href: "#tvhome-card" },
                { text: "Apple TV 4K", href: "#tvhome-card" },
                { text: "HomePod", href: "#tvhome-card" },
                { text: "HomePod mini", href: "#tvhome-card" }
            ],
            secondaryTitle: "Shop TV & Home",
            secondaryLinks: [
                { text: "Shop Apple TV 4K", href: "#tvhome-card" },
                { text: "Shop HomePod", href: "#tvhome-card" },
                { text: "Siri Remote", href: "#accessories-card" }
            ]
        },
        entertainment: {
            primaryTitle: "Explore Entertainment",
            primaryLinks: [
                { text: "Explore Entertainment", href: "#entertainment-card" },
                { text: "Apple One", href: "#entertainment-card" },
                { text: "Apple TV+", href: "#entertainment-card" },
                { text: "Apple Music", href: "#entertainment-card" },
                { text: "Apple Arcade", href: "#entertainment-card" },
                { text: "Apple Fitness+", href: "#entertainment-card" }
            ],
            secondaryTitle: "Support",
            secondaryLinks: [
                { text: "Apple TV+ Support", href: "#footer-section" },
                { text: "Apple Music Support", href: "#footer-section" }
            ]
        },
        accessories: {
            primaryTitle: "Shop Accessories",
            primaryLinks: [
                { text: "Shop All Accessories", href: "#accessories-card" },
                { text: "Mac", href: "#macbook-hero" },
                { text: "iPad", href: "#ipad-hero" },
                { text: "iPhone", href: "#iphone16pro-hero" },
                { text: "Apple Watch", href: "#watch-hero" }
            ],
            secondaryTitle: "Explore Accessories",
            secondaryLinks: [
                { text: "Made by Apple", href: "#accessories-card" },
                { text: "Beats by Dr. Dre", href: "#airpods-hero" },
                { text: "AirTag", href: "#accessories-card" }
            ]
        },
        support: {
            primaryTitle: "Explore Support",
            primaryLinks: [
                { text: "iPhone", href: "#footer-section" },
                { text: "Mac", href: "#footer-section" },
                { text: "iPad", href: "#footer-section" },
                { text: "Watch", href: "#footer-section" },
                { text: "AirPods", href: "#footer-section" },
                { text: "Music", href: "#footer-section" }
            ],
            secondaryTitle: "Get Help",
            secondaryLinks: [
                { text: "Community", href: "#footer-section" },
                { text: "Check Coverage", href: "#footer-section" },
                { text: "Repair", href: "#footer-section" }
            ]
        }
    };

    // 2. Product Details Modal Data
    const productModalSpecs = {
        "iPhone 16 Pro": {
            badge: "APPLE INTELLIGENCE",
            desc: "Featuring a stunning Grade 5 titanium design, Camera Control, 4K 120 fps Dolby Vision, and the powerhouse A18 Pro chip.",
            specs: [
                "6.3-inch or 6.9-inch Super Retina XDR display with ProMotion",
                "A18 Pro chip with 6-core GPU and 16-core Neural Engine",
                "48MP Fusion camera + 48MP Ultra Wide + 5x Telephoto",
                "Up to 33 hours video playback with USB-C (USB 3)"
            ],
            price: 1099
        },
        "iPhone 16": {
            badge: "NEW",
            desc: "Built for Apple Intelligence. Camera Control gives you an easier way to quickly access camera tools, like zoom or depth of field.",
            specs: [
                "6.1-inch or 6.7-inch Super Retina XDR OLED display",
                "A18 chip with 2x faster Neural Engine",
                "Advanced dual-camera system with Spatial capture",
                "Action button and Aerospace-grade aluminum enclosure"
            ],
            price: 799
        },
        "MacBook Pro": {
            badge: "M4 FAMILY",
            desc: "MacBook Pro features the most advanced lineup of chips ever built for a pro laptop, with up to 24 hours of battery life.",
            specs: [
                "14-inch or 16-inch Liquid Retina XDR display (1600 nits peak HDR)",
                "Apple M4, M4 Pro, or M4 Max chip with hardware ray tracing",
                "Three Thunderbolt 5 ports, HDMI, SDXC card slot, MagSafe 3",
                "12MP Center Stage camera and six-speaker sound system"
            ],
            price: 1999
        },
        "Apple Watch Series 10": {
            badge: "SERIES 10",
            desc: "Our thinnest watch ever with our biggest, most advanced display. Now featuring sleep apnea notifications and faster charging.",
            specs: [
                "Wide-angle OLED display — up to 40% brighter at an angle",
                "S10 SiP with 4-core Neural Engine and double tap gesture",
                "Depth gauge to 6m and water temperature sensor",
                "80% charge in about 30 minutes"
            ],
            price: 429
        },
        "iPad Pro": {
            badge: "M4 CHIP",
            desc: "The thinnest Apple product ever. Crushing performance with Apple M4 and the breakthrough Ultra Retina XDR tandem OLED display.",
            specs: [
                "11-inch or 13-inch Ultra Retina XDR display with ProMotion",
                "Apple M4 chip with up to 10-core CPU and 10-core GPU",
                "Supports Apple Pencil Pro and Magic Keyboard for iPad Pro",
                "Thunderbolt / USB 4 support up to 40Gb/s"
            ],
            price: 1299
        },
        "AirPods Pro 2": {
            badge: "H2 CHIP",
            desc: "Up to 2x more Active Noise Cancellation, Adaptive Transparency, Personalized Spatial Audio, and clinical-grade Hearing Aid capability.",
            specs: [
                "Apple H2 headphone chip with custom low-distortion driver",
                "Dust, sweat, and water resistant (IP54)",
                "MagSafe Charging Case (USB-C) with Precision Finding speaker",
                "Up to 6 hours of listening time on a single charge"
            ],
            price: 249
        },
        "Apple Vision Pro": {
            badge: "VISIONOS 2",
            desc: "Apple Vision Pro seamlessly blends digital content with your physical space. Navigate simply by using your eyes, hands, and voice.",
            specs: [
                "Custom micro-OLED displays with 23 million pixels",
                "Dual-chip performance: Apple M2 + dedicated Apple R1 chip",
                "Spatial Audio with dynamic head tracking",
                "Optic ID iris-based biometric authentication"
            ],
            price: 3499
        },
        "MacBook Air": {
            badge: "M3 CHIP",
            desc: "Strikingly thin and fast so you can work, play, or create anywhere. With up to 18 hours of battery life.",
            specs: [
                "13.6-inch or 15.3-inch Liquid Retina display",
                "Apple M3 chip with 8-core CPU and up to 10-core GPU",
                "Supports up to two external displays with laptop lid closed",
                "Silent, fanless aluminum design"
            ],
            price: 1099
        },
        "Apple Trade In": {
            badge: "APPLE TRADE IN",
            desc: "Turn the device you have into the one you want. Get instant credit toward a new iPhone, Mac, iPad, or Apple Watch.",
            specs: [
                "iPhone 15 Pro Max — Up to $650 credit",
                "iPhone 14 Pro — Up to $450 credit",
                "iPhone 13 — Up to $300 credit",
                "Free recycling if your device isn't eligible for credit"
            ],
            price: 0
        },
        "Apple TV+": {
            badge: "APPLE ORIGINALS",
            desc: "Stream award-winning Apple Originals on every screen in 4K HDR with Dolby Vision and Dolby Atmos.",
            specs: [
                "New Apple Originals added every month",
                "Watch on the Apple TV app across iPhone, iPad, Mac, and smart TVs",
                "Share with up to five family members via Family Sharing",
                "7 days free, then $9.99/month"
            ],
            price: 10
        }
    };

    const $flyout = $("#gn-flyout");
    const $searchPanel = $("#gn-search-panel");
    const $bagPanel = $("#gn-bag-panel");
    const $curtain = $("#global-curtain");
    const $globalNav = $("#globalnav");

    function closeAllPanels() {
        $flyout.removeClass("open");
        $searchPanel.removeClass("open");
        $bagPanel.removeClass("open");
        $curtain.removeClass("active");
        $globalNav.removeClass("menu-open");
    }

    // 3. Hover Mega-Menu Logic
    $(".gn-menu-item").on("mouseenter", function () {
        const key = $(this).data("menu");
        const data = megaMenuData[key];
        if (!data) return;

        $searchPanel.removeClass("open");
        $bagPanel.removeClass("open");

        let primaryHtml = data.primaryLinks
            .map((item) => `<li><a href="${item.href}" class="flyout-nav-anchor">${item.text}</a></li>`)
            .join("");

        let secondaryHtml = data.secondaryLinks
            .map((item) => `<li><a href="${item.href}" class="flyout-nav-anchor">${item.text}</a></li>`)
            .join("");

        $("#flyout-dynamic-content").html(`
            <div class="col-md-5">
                <p class="flyout-col-title">${data.primaryTitle}</p>
                <ul class="flyout-primary-list">${primaryHtml}</ul>
            </div>
            <div class="col-md-4">
                <p class="flyout-col-title">${data.secondaryTitle}</p>
                <ul class="flyout-secondary-list">${secondaryHtml}</ul>
            </div>
        `);

        $flyout.addClass("open");
        $curtain.addClass("active");
        $globalNav.addClass("menu-open");
    });

    $globalNav.on("mouseleave", function () {
        if (!$searchPanel.hasClass("open") && !$bagPanel.hasClass("open")) {
            closeAllPanels();
        }
    });

    $curtain.on("click", closeAllPanels);

    $(document).on("click", ".flyout-nav-anchor", function () {
        closeAllPanels();
    });

    // 4. Search Panel Toggle & Live Filter
    const searchCatalog = [
        { title: "iPhone 16 Pro", href: "#iphone16pro-hero" },
        { title: "iPhone 16", href: "#iphone16-hero" },
        { title: "MacBook Pro M4", href: "#macbook-hero" },
        { title: "MacBook Air M3", href: "#tvhome-card" },
        { title: "iPad Pro 13-inch", href: "#ipad-hero" },
        { title: "Apple Watch Series 10", href: "#watch-hero" },
        { title: "AirPods Pro 2", href: "#airpods-hero" },
        { title: "Apple Vision Pro", href: "#vision-hero" },
        { title: "Apple Trade In", href: "#accessories-card" },
        { title: "Apple TV+ Originals", href: "#entertainment-card" }
    ];

    $("#gn-search-btn").on("click", function () {
        const isOpen = $searchPanel.hasClass("open");
        closeAllPanels();
        if (!isOpen) {
            $searchPanel.addClass("open");
            $curtain.addClass("active");
            $globalNav.addClass("menu-open");
            setTimeout(() => $("#apple-search-input").focus(), 150);
        }
    });

    $("#apple-search-input").on("input", function () {
        const query = $(this).val().toLowerCase().trim();
        const filtered = searchCatalog.filter((item) => item.title.toLowerCase().includes(query));
        const html = filtered.length
            ? filtered.map((item) => `<li><a href="${item.href}" class="search-link flyout-nav-anchor"><span>&rarr;</span> ${item.title}</a></li>`).join("")
            : `<li class="text-muted py-2">No matching results found on apple.com</li>`;
        $("#search-results-list").html(html);
    });

    $("#clear-search-btn").on("click", function () {
        $("#apple-search-input").val("").trigger("input").focus();
    });

    // 5. Shopping Bag State & Persistence
    let shoppingBag = JSON.parse(localStorage.getItem("apple_bag")) || [];

    function renderBag() {
        const $container = $("#bag-items-container");
        const $footer = $("#bag-summary-footer");
        const $badge = $("#bag-badge");

        if (shoppingBag.length === 0) {
            $container.html(`
                <h3 class="bag-title">Your Bag is empty.</h3>
                <p class="bag-subtitle">Sign in to see if you have any saved items, or explore our latest products below.</p>
            `);
            $footer.addClass("d-none");
            $badge.removeClass("has-items").text("0");
            return;
        }

        let total = 0;
        const itemsHtml = shoppingBag
            .map((item, idx) => {
                total += item.price;
                return `
                    <div class="bag-item-row">
                        <div>
                            <div class="bag-item-title">${item.name}</div>
                            <div class="bag-item-price">$${item.price.toLocaleString()}.00</div>
                        </div>
                        <button class="remove-bag-item" data-index="${idx}">Remove</button>
                    </div>
                `;
            })
            .join("");

        $container.html(`<h3 class="bag-title mb-3">Your Bag (${shoppingBag.length})</h3>${itemsHtml}`);
        $("#bag-total-price").text(`$${total.toLocaleString()}.00`);
        $footer.removeClass("d-none");
        $badge.addClass("has-items").text(shoppingBag.length);
    }

    function showToast(msg) {
        const $toast = $("#apple-toast");
        $toast.text(msg).addClass("show");
        setTimeout(() => $toast.removeClass("show"), 2600);
    }

    $(document).on("click", ".add-to-bag-btn", function () {
        const name = $(this).data("name");
        const price = Number($(this).data("price"));
        shoppingBag.push({ name, price });
        localStorage.setItem("apple_bag", JSON.stringify(shoppingBag));
        renderBag();
        showToast(`${name} added to Bag`);
    });

    $(document).on("click", ".remove-bag-item", function () {
        const idx = Number($(this).data("index"));
        shoppingBag.splice(idx, 1);
        localStorage.setItem("apple_bag", JSON.stringify(shoppingBag));
        renderBag();
    });

    $("#gn-bag-btn").on("click", function () {
        const isOpen = $bagPanel.hasClass("open");
        closeAllPanels();
        if (!isOpen) {
            renderBag();
            $bagPanel.addClass("open");
            $curtain.addClass("active");
            $globalNav.addClass("menu-open");
        }
    });

    $("#checkout-btn").on("click", function () {
        shoppingBag = [];
        localStorage.setItem("apple_bag", JSON.stringify(shoppingBag));
        renderBag();
        closeAllPanels();
        showToast("Order placed! Thank you for shopping at Apple.");
    });

    renderBag();

    // 6. Product Detail Modal
    const productModal = new bootstrap.Modal(document.getElementById("productDetailModal"));
    let activeModalProduct = null;

    $(document).on("click", ".open-modal-btn", function () {
        const productKey = $(this).data("product");
        const info = productModalSpecs[productKey];
        if (!info) return;

        activeModalProduct = { name: productKey, price: info.price };
        $("#modal-badge").text(info.badge);
        $("#modal-title").text(productKey);
        $("#modal-desc").text(info.desc);
        $("#modal-specs").html(info.specs.map((s) => `<li>&bull; ${s}</li>`).join(""));

        if (info.price > 0) {
            $("#modal-buy-btn").show().text(`Add to Bag — $${info.price.toLocaleString()}`);
        } else {
            $("#modal-buy-btn").hide();
        }

        productModal.show();
    });

    $("#modal-buy-btn").on("click", function () {
        if (!activeModalProduct || activeModalProduct.price <= 0) return;
        shoppingBag.push(activeModalProduct);
        localStorage.setItem("apple_bag", JSON.stringify(shoppingBag));
        renderBag();
        productModal.hide();
        showToast(`${activeModalProduct.name} added to Bag`);
    });

    // 7. Mobile Drawer & Footer Accordion
    $("#gn-mobile-toggle").on("click", function () {
        $(this).toggleClass("active");
        $("#mobile-menu-drawer").toggleClass("open");
    });

    $(".mobile-nav-link").on("click", function () {
        $("#gn-mobile-toggle").removeClass("active");
        $("#mobile-menu-drawer").removeClass("open");
    });

    $(".footer-col-heading").on("click", function () {
        if ($(window).width() <= 833) {
            $(this).parent(".footer-group").toggleClass("expanded");
        }
    });

    // 8. Apple TV+ Carousel Auto-play & Dots
    let currentSlide = 0;
    const $slides = $(".tv-slide");
    const $dots = $(".tv-dot");

    function goToSlide(index) {
        $slides.removeClass("active").eq(index).addClass("active");
        $dots.removeClass("active").eq(index).addClass("active");
        currentSlide = index;
    }

    $dots.on("click", function () {
        goToSlide(Number($(this).data("index")));
    });

    setInterval(() => {
        const next = (currentSlide + 1) % $slides.length;
        goToSlide(next);
    }, 5500);
});