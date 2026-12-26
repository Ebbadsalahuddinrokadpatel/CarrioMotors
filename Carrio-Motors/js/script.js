$(function () {
  'use strict';

  const $win = $(window);
  const $nav = $('#mainNav');

  // Browser-local demo counter: refreshes do not increment it; a new browser session does.
  let visits = parseInt(localStorage.getItem('carrioDemoVisits') || '0', 10);
  if (!sessionStorage.getItem('carrioVisitSession')) {
    visits += 1;
    localStorage.setItem('carrioDemoVisits', visits);
    sessionStorage.setItem('carrioVisitSession', 'counted');
  }
  const $visitor = $('#visitorCount');
  $({ count: 0 }).animate({ count: visits }, { duration: 700, easing: 'swing', step: function () { $visitor.text(Math.floor(this.count).toLocaleString()); } });

  function updateNav() { $nav.toggleClass('scrolled', $win.scrollTop() > 40); }
  updateNav(); $win.on('scroll', updateNav);

  $('.navbar-nav .nav-link').on('click', function () {
    $('.navbar-nav .nav-link').removeClass('active');
    $(this).addClass('active');
    $('.navbar-collapse').collapse('hide');
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  const countersStarted = new WeakSet();
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted.has(entry.target)) {
        countersStarted.add(entry.target); const target = +entry.target.dataset.target;
        $({ n: 0 }).animate({ n: target }, { duration: 1600, step: function () { entry.target.textContent = Math.ceil(this.n); } });
      }
    });
  }, { threshold: .5 });
  document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

  const brands = [
    ['BMW','assets/images/brands/bmw.svg','Sheer driving pleasure through iconic performance and precision.'],
    ['Audi','assets/images/brands/audi.svg','Progressive luxury, technology and quattro confidence.'],
    ['Hyundai','assets/images/brands/hyundai.svg','Modern design, advanced mobility and everyday reliability.'],
    ['Jeep','assets/images/brands/jeep.svg','Legendary freedom and capability for every terrain.'],
    ['Suzuki','assets/images/brands/suzuki.svg','Compact efficiency with trusted Japanese engineering.'],
    ['Kia','assets/images/brands/kia.svg','Bold styling, smart technology and innovative value.'],
    ['MG','assets/images/brands/mg.svg','Dynamic British heritage reimagined for modern roads.']
  ];
  $('#brandGrid').html(brands.map(b => `<div class="col-md-6 col-lg-4 col-xl-3 reveal"><article class="brand-card"><div class="brand-logo-wrap"><img src="${b[1]}" alt="${b[0]} logo" loading="lazy"></div><div class="brand-body"><h3>${b[0]}</h3><p>${b[2]}</p><a class="text-link brand-explore" href="#cars" data-brand="${b[0]}">Explore Cars <i class="bi bi-arrow-right"></i></a></div></article></div>`).join(''));

  const categories = [
    ['Luxury Cars','assets/images/cars/bmw.jpg','Refined comfort and exceptional craftsmanship.','Luxury'],
    ['Sports Cars','assets/images/cars/mg.jpg','Thrilling acceleration and unmistakable design.','Sports'],
    ['SUVs','assets/images/cars/jeep.jpg','Commanding presence for every journey.','SUV'],
    ['Sedans','assets/images/cars/audi.jpg','Elegant proportions with everyday versatility.','Sedan'],
    ['Hatchbacks','assets/images/cars/suzuki.jpg','Compact agility with intelligent packaging.','Hatchback'],
    ['Electric Vehicles','assets/images/cars/kia.jpg','Quiet, efficient performance for tomorrow.','Electric'],
    ['Family Cars','assets/images/cars/hyundai.jpg','Space, safety and comfort for every passenger.','Family']
  ];
  $('#performanceGrid').html(categories.map(c => `<div class="col-md-6 col-lg-4 reveal"><article class="category-card"><img src="${c[1]}" alt="${c[0]}" loading="lazy"><div class="category-body"><h3>${c[0]}</h3><p>${c[2]}</p><button class="text-link category-explore" data-category="${c[3]}" type="button">Explore <i class="bi bi-arrow-right"></i></button></div></article></div>`).join(''));

  let allCars = [];
  let activeBrand = 'All';
  let activeCategory = null;

  // Curated Unsplash photo sets keep each brand visually consistent across the 84-car inventory.
  const brandVisuals = {
    BMW: ['assets/images/cars/bmw.jpg','assets/images/cars/bmw.jpg','assets/images/cars/bmw.jpg'],
    Audi: ['assets/images/cars/audi.jpg','assets/images/cars/audi.jpg','assets/images/cars/audi.jpg'],
    Hyundai: ['assets/images/cars/hyundai.jpg','assets/images/cars/hyundai.jpg','assets/images/cars/hyundai.jpg'],
    Jeep: ['assets/images/cars/jeep.jpg','assets/images/cars/jeep.jpg','assets/images/cars/jeep.jpg'],
    Suzuki: ['assets/images/cars/suzuki.jpg','assets/images/cars/suzuki.jpg','assets/images/cars/suzuki.jpg'],
    Kia: ['assets/images/cars/kia.jpg','assets/images/cars/kia.jpg','assets/images/cars/kia.jpg'],
    MG: ['assets/images/cars/mg.jpg','assets/images/cars/mg.jpg','assets/images/cars/mg.jpg']
  };

  function categoryPhoto(car) {
    const categoryImages = {
      Electric: 'assets/images/cars/kia.jpg', Sports: 'assets/images/cars/mg.jpg', Luxury: 'assets/images/cars/bmw.jpg',
      SUV: 'assets/images/cars/jeep.jpg', Family: 'assets/images/cars/kia.jpg', Hatchback: 'assets/images/cars/suzuki.jpg', Sedan: 'assets/images/cars/audi.jpg'
    };
    return categoryImages[car.category] || 'assets/images/cars/bmw.jpg';
  }

  function assignVisualToCars(cars) {
    return cars.map(car => {
      car.image = `assets/images/cars/models/car-${String(car.id).padStart(3, '0')}.jpg`;
      car.fallbackImage = (brandVisuals[car.brand] || [categoryPhoto(car)])[0];
      return car;
    });
  }

  function formatPrice(price) { return 'PKR ' + Number(price).toLocaleString('en-PK'); }

  function carCard(car) {
    return `<div class="col-sm-6 col-lg-4 col-xl-3 car-card-wrap"><article class="car-card"><div class="car-image-wrap" data-id="${car.id}"><img src="${car.image}" data-fallback="${car.fallbackImage}" alt="${car.brand} ${car.model}" loading="eager"><span class="year-tag">${car.year}</span></div><div class="car-body"><span class="car-brand">${car.brand}</span><h3>${car.model}</h3><div class="car-specs"><span><i class="bi bi-fuel-pump"></i>${car.fuel}</span><span><i class="bi bi-gear"></i>${car.transmission}</span><span><i class="bi bi-speedometer2"></i>${car.hp} HP</span></div><div class="car-footer"><span class="car-price">${formatPrice(car.price)}</span><div class="car-actions"><button type="button" class="view-details" data-id="${car.id}">Details</button><button type="button" class="add-purchase" data-id="${car.id}"><i class="bi bi-bag-plus"></i> Add</button></div></div></div></article></div>`;
  }

  function renderCars() {
    let list = [...allCars];
    if (activeBrand !== 'All') list = list.filter(c => c.brand === activeBrand);
    if (activeCategory) list = list.filter(c => c.category === activeCategory);
    const query = $('#carSearch').val().trim().toLowerCase();
    if (query) list = list.filter(c => `${c.brand} ${c.model}`.toLowerCase().includes(query));
    const sort = $('#sortCars').val();
    if (sort === 'low') list.sort((a,b) => a.price-b.price);
    if (sort === 'high') list.sort((a,b) => b.price-a.price);
    if (sort === 'name') list.sort((a,b) => a.model.localeCompare(b.model));
    $('#carsGrid').fadeOut(120, function () {
      $(this).html(list.map(carCard).join('')).fadeIn(260);
      renderPurchaseBox();
      $('.reveal').each(function(){ $(this).addClass('visible'); });
    });
  }

  $('#ajaxStatus').show();
  $.ajax({
    url: 'js/cars.json', dataType: 'json', cache: false,
    success: function (cars) {
      allCars = assignVisualToCars(cars);
      $('#ajaxStatus').html(`<i class="bi bi-check-circle text-warning"></i><span>${cars.length} premium vehicles loaded successfully</span>`).delay(900).fadeOut(300);
      renderCars();
    },
    error: function () {
      $('#ajaxStatus').html('<i class="bi bi-exclamation-triangle text-warning"></i><span>Unable to load local inventory. Open this project through VS Code Live Server, not file://.</span>').addClass('text-warning');
    }
  });

  $(document).on('click','.brand-explore',function(){
    const brand=$(this).data('brand'); activeBrand=brand; activeCategory=null;
    $('.filter-btn').removeClass('active').filter(`[data-brand="${brand}"]`).addClass('active');
    $('#carSearch').val(''); renderCars();
  });
  $(document).on('click','.filter-btn',function(){
    activeBrand=$(this).data('brand'); activeCategory=null; $('.filter-btn').removeClass('active'); $(this).addClass('active'); renderCars();
  });
  $(document).on('click','.category-explore',function(){
    activeCategory=$(this).data('category'); activeBrand='All'; $('#carSearch').val(''); $('.filter-btn').removeClass('active').filter('[data-brand="All"]').addClass('active'); renderCars(); $('html,body').animate({scrollTop:$('#cars').offset().top-75},600);
  });
  $('#carSearch').on('input',renderCars); $('#sortCars').on('change',renderCars);

  $(document).on('click','.view-details,.car-image-wrap',function(){
    const car=allCars.find(c=>c.id==$(this).data('id')); if(!car)return;
    $('#modalImage').attr({src:car.image,alt:`${car.brand} ${car.model}`}).data('fallback',car.fallbackImage);
    $('#modalBrand').text(car.brand); $('#modalModel').text(car.model); $('#modalPrice').text(formatPrice(car.price));
    $('#modalSpecs').html(`<div><small>Model Year</small><strong>${car.year}</strong></div><div><small>Engine</small><strong>${car.engine}</strong></div><div><small>Horsepower</small><strong>${car.hp} HP</strong></div><div><small>Fuel Type</small><strong>${car.fuel}</strong></div><div><small>Transmission</small><strong>${car.transmission}</strong></div><div><small>Mileage</small><strong>${car.mileage}</strong></div>`);
    $('#modalColors').text(car.colors.join(', ')); $('#modalFeatures').text(car.features.join(', ')); $('#modalDealer').text(car.dealer); $('#modalWarranty').text(car.warranty);
    bootstrap.Modal.getOrCreateInstance(document.getElementById('carModal')).show();
  });

  const warranties=[['BMW','assets/images/brands/bmw.svg','3 years','Selected new-vehicle coverage','Mileage limits and exclusions may apply'],['Audi','assets/images/brands/audi.svg','3 years','Mechanical and electrical sample plan','Terms vary by model and registration'],['Hyundai','assets/images/brands/hyundai.svg','5 years','Powertrain and roadside assistance demo','Commercial use may be excluded'],['Jeep','assets/images/brands/jeep.svg','3 years','Limited sample bumper-to-bumper cover','Off-road misuse may void coverage'],['Suzuki','assets/images/brands/suzuki.svg','3 years','Sample manufacturer-backed warranty','Maintenance schedule must be followed'],['Kia','assets/images/brands/kia.svg','5 years','Extended powertrain demo coverage','Wear items are generally excluded'],['MG','assets/images/brands/mg.svg','4 years','Mechanical and roadside demo plan','Regional terms can differ']];
  $('#warrantyGrid').html(warranties.map(w=>`<div class="col-md-6 col-lg-4 reveal"><article class="warranty-card"><div class="warranty-head"><img src="${w[1]}" alt="${w[0]} logo"><h3>${w[0]}</h3></div><div class="warranty-duration">${w[2]}</div><p>${w[3]}</p><ul><li>${w[4]}</li><li>Demo information only — not an official offer</li></ul><button class="text-link border-0 bg-transparent" type="button">Learn More <i class="bi bi-arrow-right"></i></button></article></div>`).join(''));

  const finance=[['BMW','BMW 3 Series','PKR 1,500,000','60 months','9.5% sample markup'],['Audi','Audi A4','PKR 1,800,000','48 months','10.5% sample markup'],['Hyundai','Hyundai Tucson','PKR 1,300,000','60 months','11.0% sample markup'],['Jeep','Jeep Compass','PKR 1,400,000','48 months','10.0% sample markup'],['Suzuki','Suzuki Swift','PKR 550,000','36 months','12.0% sample markup'],['Kia','Kia Sportage','PKR 1,600,000','60 months','10.5% sample markup'],['MG','MG HS','PKR 1,350,000','48 months','11.5% sample markup']];
  $('#financeGrid').html(finance.map(f=>`<div class="col-md-6 col-lg-4 reveal"><article class="finance-card"><h3>${f[0]} <small>${f[1]}</small></h3><div class="finance-price">${f[2]} down</div><dl><dt>Duration</dt><dd>${f[3]}</dd><dt>Interest</dt><dd>${f[4]}</dd></dl><button class="text-link border-0 bg-transparent apply-now" type="button">Apply Now <i class="bi bi-arrow-right"></i></button></article></div>`).join(''));

  function calculateFinance(){const price=+$('#vehiclePrice').val(),down=+$('#downPayment').val(),months=+$('#loanMonths').val(),rate=+$('#interestRate').val();const principal=Math.max(price-down,0),r=rate/100/12;const monthly=r===0?principal/months:principal*r*Math.pow(1+r,months)/(Math.pow(1+r,months)-1);$('#monthlyEstimate').text('PKR '+Math.max(monthly,0).toLocaleString('en-PK',{maximumFractionDigits:0}));} $('#calculateFinance').on('click',calculateFinance); calculateFinance();

  const gallery=[['Luxury sedan','assets/images/cars/bmw.jpg'],['Sports coupe','assets/images/cars/mg.jpg'],['Premium showroom','assets/images/cars/audi.jpg'],['Luxury interior','assets/images/cars/audi.jpg'],['Performance detail','assets/images/cars/jeep.jpg'],['Modern SUV','assets/images/cars/kia.jpg']];
  $('#galleryGrid').html(gallery.map(g=>`<div class="gallery-item reveal" data-image="${g[1]}" tabindex="0"><img src="${g[1]}" alt="${g[0]}" loading="lazy"><span>${g[0]}</span></div>`).join(''));
  $(document).on('click keydown','.gallery-item',function(e){if(e.type==='keydown'&&e.key!=='Enter')return;$('#galleryModalImage').attr('src',$(this).data('image'));bootstrap.Modal.getOrCreateInstance(document.getElementById('imageModal')).show();});

  const why=[['bi-gem','Premium Car Collection','Hand-selected vehicles across the most admired automotive brands.'],['bi-award','Trusted Dealership','Transparent guidance and a polished ownership experience.'],['bi-headset','Excellent Customer Service','Responsive support at every stage of your journey.'],['bi-person-badge','Professional Staff','Automotive specialists committed to informed decisions.'],['bi-cash-stack','Hassle-Free Financing','Flexible sample plans tailored to individual budgets.'],['bi-tools','Reliable After-Sales Support','Dedicated care to keep every journey rewarding.']];
  $('#whyGrid').html(why.map(w=>`<div class="col-md-6 col-lg-4 reveal"><article class="why-card"><i class="bi ${w[0]}"></i><h3>${w[1]}</h3><p>${w[2]}</p></article></div>`).join(''));

  const testimonials=[['https://i.pravatar.cc/160?img=12','Ahmed Raza','Excellent attention to detail. The team made selecting my BMW simple and genuinely enjoyable.'],['https://i.pravatar.cc/160?img=47','Sara Khan','The showroom experience was premium, transparent and efficient. I felt supported throughout.'],['https://i.pravatar.cc/160?img=33','Hamza Malik','A fantastic range of SUVs and very knowledgeable staff. Highly recommended.'],['https://i.pravatar.cc/160?img=45','Maha Qureshi','Carrio Motors made financing clear and stress-free. I am delighted with my new Kia.']];
  $('#testimonialInner').html(testimonials.map((t,i)=>`<div class="carousel-item ${i===0?'active':''}"><article class="testimonial-card"><img src="${t[0]}" alt="${t[1]}"><div class="stars">★★★★★</div><h3>${t[1]}</h3><p>“${t[2]}”</p></article></div>`).join(''));

  $('#contactForm').on('submit',function(e){e.preventDefault();const form=this;let valid=true;$(form).find('[required]').each(function(){if(!$(this).val().trim())valid=false;if($(this).attr('type')==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($(this).val()))valid=false;$(this).toggleClass('is-invalid',!$(this).val().trim());});if(!valid){$('#formStatus').text('Please complete all fields with valid information.').fadeIn();return;}$('#formStatus').text('Thank you! Your demo message was validated successfully.').fadeIn();form.reset();});

  $('[data-footer-brand]').on('click',function(){const brand=$(this).data('footer-brand');activeBrand=brand;activeCategory=null;$('.filter-btn').removeClass('active').filter(`[data-brand="${brand}"]`).addClass('active');renderCars();});

  function updateTicker(){const now=new Date();$('#tickerDate').text(now.toLocaleDateString(undefined,{weekday:'short',year:'numeric',month:'short',day:'numeric'}));$('#tickerTime').text(now.toLocaleTimeString());} updateTicker();setInterval(updateTicker,1000);$('#year').text(new Date().getFullYear());

  // Geolocation requires HTTPS or localhost and explicit visitor permission.
  function requestLocation(){
    if(!navigator.geolocation){$('#tickerLocation').text('Location unavailable');$('#heroLocationButton span').text('Location unavailable');return;}
    $('#tickerLocation').text('Requesting location permission…');$('#heroLocationButton span').text('Allow Location');
    navigator.geolocation.getCurrentPosition(function(){
      $('#tickerLocation').text('Visitor location: access permitted');
      $('#heroLocationButton').html('<i class="bi bi-check-lg"></i><span>Location Shared</span>').prop('disabled',true);
    },function(err){
      const message=err.code===1?'Location permission denied':'Location unavailable';
      $('#tickerLocation').text(message);$('#heroLocationButton span').text(message);
    },{enableHighAccuracy:false,timeout:10000,maximumAge:300000});
  }
  $('#heroLocationButton').on('click',requestLocation);

  $(document).on('click','.apply-now',function(){ $('html,body').animate({scrollTop:$('#finance .finance-calculator').offset().top-90},650); $('#vehiclePrice').focus(); });

  $(document).on('error', '.car-card img, .modal-car-image, .gallery-item img, .category-card img', function () {
    const fallback = $(this).data('fallback') || 'assets/images/cars/bmw.jpg';
    if (this.src && !this.src.endsWith(fallback)) this.src = fallback;
  });

  let purchaseCars = [];
  try { purchaseCars = JSON.parse(localStorage.getItem('carrioPurchaseBox') || '[]'); } catch (_) { purchaseCars = []; }

  function renderPurchaseBox() {
    const ids = new Set(purchaseCars.map(c => c.id));
    $('.add-purchase').removeClass('added').html('<i class="bi bi-bag-plus"></i> Add');
    $('.add-purchase').each(function(){ if(ids.has(Number($(this).data('id')))) $(this).addClass('added').html('<i class="bi bi-check-lg"></i> Added'); });
    $('#purchaseCount').text(purchaseCars.length);
    $('#purchaseTotalCars').text(purchaseCars.length);
    $('#purchaseTotal').text(formatPrice(purchaseCars.reduce((sum,c)=>sum+Number(c.price),0)));
    if (!purchaseCars.length) {
      $('#purchaseItems').html('<div class="purchase-empty"><i class="bi bi-bag"></i><b>No vehicles selected</b><p>Add a car to build your purchase selection.</p></div>');
    } else {
      $('#purchaseItems').html(purchaseCars.map(car=>`<article class="purchase-item"><img src="${car.image}" alt="${car.brand} ${car.model}"><div><h4>${car.brand} ${car.model}</h4><span>${formatPrice(car.price)}</span></div><button class="purchase-remove" type="button" data-id="${car.id}" aria-label="Remove ${car.model}"><i class="bi bi-x-lg"></i></button></article>`).join(''));
    }
  }

  $(document).on('click','.add-purchase',function(){
    const car=allCars.find(c=>c.id==$(this).data('id')); if(!car)return;
    if(!purchaseCars.some(c=>c.id===car.id)) { purchaseCars.push(car); localStorage.setItem('carrioPurchaseBox',JSON.stringify(purchaseCars)); renderPurchaseBox(); $(this).addClass('added').html('<i class="bi bi-check-lg"></i> Added'); }
  });
  $(document).on('click','.purchase-remove',function(){
    purchaseCars=purchaseCars.filter(c=>c.id!==Number($(this).data('id'))); localStorage.setItem('carrioPurchaseBox',JSON.stringify(purchaseCars)); renderPurchaseBox();
  });
  $('#purchaseSubmit').on('click',function(){
    if(!purchaseCars.length){ $(this).html('Select a vehicle first').addClass('disabled'); setTimeout(()=>$(this).html('Request Purchase <i class="bi bi-arrow-right"></i>').removeClass('disabled'),1800); return; }
    $(this).html('<i class="bi bi-check-circle"></i> Demo request recorded').prop('disabled',true);
    setTimeout(()=>$(this).html('Request Purchase <i class="bi bi-arrow-right"></i>').prop('disabled',false),2200);
  });
  renderPurchaseBox();
});