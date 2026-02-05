document.getElementById('mobileToggle')?.addEventListener('click', () => {
  document.getElementById('mobileNav')?.classList.toggle('hidden');
});

const destinations = ['Eiffel Tower', 'Machu Picchu', 'Great Wall', 'Statue of Liberty', 'Taj Mahal', 'Opera House', 'Colosseum', 'Grand Canyon'];
const images = ['tower.png','machu.png','wall.png','Newyork.png','taj.png','opera.png','coloseum.png','canyon.png'];


const tours = [
  {
    title: 'California Sunset/Twilight Boat Cruise',
    price: 48.25,
    days: '2 days 3 nights',
    rating: 4.9,
    reviews: 128,
    img: 'assets/images/boat.png' ,
    alt:'California',
    badge: { text: 'Best Seller', color: 'bg-green-700' },
    wishlist: false
  },
  {
    title: 'NYC: Food Tastings and Culture Tour',
    price: 17.32,
    days: '3 days 3 nights',
    rating: 4.96,
    reviews: 245,
    img: 'assets/images/palace.png',
    alt: 'Palace',
    badge: { text: 'Top Rated', color: 'bg-purple-700' },
    wishlist: true
  },
  {
    title: 'Grand Canyon Horseshoe Bend 2 days',
    price: 15.63,
    days: '2 days 2 nights',
    rating: 4.8,
    reviews: 89,
    img: 'assets/images/canyon.png',
    alt:'Canyon',
    badge: null,
    wishlist: false
  }
];


const blogPosts = [
  { caption: 'Ultimate Travel Planning Guide', meta: '10 Tips for a Seamless Journey', image: 'assets/images/news1.png' },
  { caption: 'Top 10 Travel Hacks for Budget-Conscious', meta: 'Save more on flights & stays', image: 'assets/images/news2.png' },
  { caption: 'Discovering Hidden Gems', meta: 'Off-the-beaten-path', image: 'assets/images/news3.png' }
];


const testData = [
  { name: 'Sara Mohamed', place: 'Jakarta', quote: 'The best booking system...', avatar: 'profile3.png' },
  { name: 'Arend John', place: 'California', quote: 'Excellent service...', avatar: 'profile3.png' },
  { name: 'Sophie Moore', place: 'New York', quote: 'My go-to platform...', avatar: 'profile3.png' }
];


const spotCities = ['Venice', 'New York', 'Amsterdam', 'Budapest', 'Lisbon', 'London', 'Ottawa', 'Paris'];
const spotFiles = ['Venice.png', 'Newyork.png', 'Amsterdam.png', 'Budapest.png', 'Lisbon.png', 'London.png', 'Ottawa.png', 'Paris.png'];


const destRow = document.getElementById('destRow');
const toursGrid = document.getElementById('toursGrid');
const testimonialsEl = document.getElementById('testimonials');
const spotsGrid = document.getElementById('spotsGrid');
const blogGrid = document.getElementById('blogGrid');


destinations.forEach((d, i) => {
  const el = document.createElement('div');

  el.className = `
    flex-shrink-0
    w-[132px]
    flex
    flex-col
    items-center
    text-center
    snap-start
  `;

  el.innerHTML = `
    <!-- Image Capsule -->
    <div class="w-[132px] h-[192px] overflow-hidden rounded-full shadow-md">
      <img
        src="assets/images/${images[i]}"
        alt="${d}"
        class="w-full h-full object-cover"
        loading="lazy"
      />
    </div>

    <!-- Destination Name -->
    <h3 class="mt-4 text-sm font-semibold text-gray-900">
      ${d}
    </h3>

    <!-- Tours -->
    <p class="mt-1 text-xs font-normal text-gray-400">
      356 Tours
    </p>
  `;

  destRow?.appendChild(el);
});

// Destinations slider arrows (Popular Destinations section)
const destPrev = document.getElementById('destPrev');
const destNext = document.getElementById('destNext');

function scrollDestinations(delta) {
  if (!destRow) return;
  destRow.scrollBy({ left: delta, behavior: 'smooth' });
}

destPrev?.addEventListener('click', () => scrollDestinations(-260));
destNext?.addEventListener('click', () => scrollDestinations(260));


function renderTours(list) {
  if (!toursGrid) return;
  toursGrid.innerHTML = '';
  list.forEach((t, index) => {
    const card = document.createElement('article');
    card.className = 'group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer';

    const badgeHTML = t.badge ? `
      <div class="absolute top-3 left-3 z-10 ${t.badge.color} text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
        <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.963a1 1 0 00.95.69h4.174c.969 0 .689 1.24-.288 1.24l-3.376.012a1 1 0 00-.585 1.753l1.286 3.963c.3.921-.755 1.688-1.54 1.158l-3.376-2.34a1 1 0 00-1.17 0l-3.376 2.34c-.784.53-1.84-.237-1.54-1.158l1.286-3.963a1 1 0 00-.585-1.753L2.76 8.82c-.977 0-1.257-1.24-.288-1.24h4.174a1 1 0 00.95-.69l1.286-3.963z"/></svg>
        ${t.badge.text}
      </div>` : '';

    const heartIcon = t.wishlist
      ? '<svg class="w-5 h-5 text-red-500 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>'
      : '<svg class="w-5 h-5 text-white fill-current drop-shadow-md" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';

    card.innerHTML = `
      <div class="relative">
        ${badgeHTML}
        <button class="absolute top-3 right-3 z-10 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-all" data-index="${index}">
          ${heartIcon}
        </button>
        <img src="${t.img}" alt="${t.title}" class="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy">
      </div>
      <div class="p-4">
        <h3 class="font-semibold text-base text-gray-900 line-clamp-2">${t.title}</h3>
        <p class="text-sm text-gray-500 mt-1">${t.days} • 4-6 guests</p>
        <div class="flex items-center gap-1 mt-2">
          <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.963a1 1 0 00.95.69h4.174c.969 0 .689 1.24-.288 1.24l-3.376.012a1 1 0 00-.585 1.753l1.286 3.963c.3.921-.755 1.688-1.54 1.158l-3.376-2.34a1 1 0 00-1.17 0l-3.376 2.34c-.784.53-1.84-.237-1.54-1.158l1.286-3.963a1 1 0 00-.585-1.753L2.76 8.82c-.977 0-1.257-1.24-.288-1.24h4.174a1 1 0 00.95-.69l1.286-3.963z"/></svg>
          <span class="text-sm font-medium">${t.rating}</span>
          <span class="text-xs text-gray-500">(${t.reviews} reviews)</span>
        </div>
        <div class="mt-4 flex items-center justify-between">
          <div>
            <span class="text-lg font-bold text-gray-900">$${t.price.toFixed(2)}</span>
            <span class="text-xs text-gray-500">/ person</span>
          </div>
          <button class="px-4 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition">Book Now</button>
        </div>
      </div>
    `;

    card.querySelector('button[data-index]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      tours[index].wishlist = !tours[index].wishlist;
      renderTours(tours);
    });

    toursGrid.appendChild(card);
  });
}

renderTours(tours);


document.getElementById('loadMore')?.addEventListener('click', () => {
  const more = tours.map(t => ({
    ...t,
    title: t.title ,
    price: t.price * 0.9,
    wishlist: false,
    badge: null
  }));
  tours.push(...more);
  renderTours(tours);
});


testData.forEach(t => {
  const card = document.createElement('div');
  card.className = 'flex-shrink-0 min-w-[300px] bg-white p-6 rounded-2xl shadow-soft';
  card.innerHTML = `
    <p class="text-sm text-gray-700 mb-4 leading-relaxed">${t.quote}</p>
    <div class="flex items-center gap-3">
      <img src="assets/images/${t.avatar}" alt="${t.name}" class="w-12 h-12 rounded-full object-cover" loading="lazy">
      <div>
        <div class="font-semibold text-sm text-gray-900">${t.name}</div>
        <div class="text-xs text-gray-500">${t.place}</div>
      </div>
    </div>
    <div class="flex mt-3 gap-1">
      ${Array(5).fill('<svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.963a1 1 0 00.95.69h4.174c.969 0 .689 1.24-.288 1.24l-3.376.012a1 1 0 00-.585 1.753l1.286 3.963c.3.921-.755 1.688-1.54 1.158l-3.376-2.34a1 1 0 00-1.17 0l-3.376 2.34c-.784.53-1.84-.237-1.54-1.158l1.286-3.963a1 1 0 00-.585-1.753L2.76 8.82c-.977 0-1.257-1.24-.288-1.24h4.174a1 1 0 00.95-.69l1.286-3.963z"/></svg>').join('')}
    </div>
  `;
  testimonialsEl?.appendChild(card);
});


spotCities.forEach((city, i) => {
  const displayName = city === 'New York' ? 'New York' : city;
  const file = spotFiles[i];
  const card = document.createElement('div');
  card.className = 'group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer';
  card.innerHTML = `
    <img src="assets/images/${file}" alt="${displayName}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy">
    <div class="p-4">
      <h3 class="font-semibold text-gray-900 text-base">${displayName}</h3>
      <p class="text-xs text-gray-500 mt-1 flex items-center">
        355 Tours, 248 Activities
        <svg class="w-4 h-4 ml-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </p>
    </div>
  `;
  spotsGrid?.appendChild(card);
});


blogPosts.forEach(b => {
  const el = document.createElement('article');
  el.className = 'bg-white card-radius p-4 shadow-soft';
  el.innerHTML = `
    <img src="${b.image}" alt="${b.caption}" class="w-full h-48 object-cover rounded-lg mb-3" loading="lazy" />
    <h3 class="mt-3 font-semibold text-base">${b.caption}</h3>
    <p class="text-sm text-gray-500 mt-1">${b.meta}</p>
  `;
  blogGrid?.appendChild(el);
});


document.getElementById('searchForm')?.addEventListener('submit', e => { e.preventDefault(); alert('Search demo'); });