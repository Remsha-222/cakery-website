/* CAKERY — catalogue & business config.
   Everything here is DEMO content. Replace prices, contact details and
   delivery fees with real, confirmed values before launch.
   The admin panel (#admin) can edit products in the browser; for production,
   move this data into a database (see README.md). */
window.CK = window.CK || {};

CK.config = {
  brand: 'Cakery',
  tagline: 'Patisserie & celebration cakes',
  currency: 'Rs',
  whatsapp: '',            // e.g. '923001234567' — international format, digits only. Empty = not set yet.
  instagram: '',           // e.g. 'https://www.instagram.com/yourhandle'
  email: '',               // e.g. 'hello@yourdomain.com'
  phone: '',               // shown as text only
  address: 'Rawalpindi & Islamabad',
  hours: [['Mon to Sat', '10:00 to 21:00'], ['Sunday', '12:00 to 20:00']],
  leadDays: 2,             // minimum days between order and delivery date
  zones: [                 // configurable delivery zones (demo fees)
    { id: 'rwp', city: 'Rawalpindi', fee: 300 },
    { id: 'isb', city: 'Islamabad', fee: 400 },
    { id: 'bahria', city: 'Bahria Town / DHA', fee: 450 },
    { id: 'pickup', city: 'Pick-up from studio', fee: 0 }
  ],
  payments: [              // configurable; none of these processes money on this site
    { id: 'cod', label: 'Cash on delivery', note: 'Pay when your order arrives.' },
    { id: 'bank', label: 'Bank transfer', note: 'Account details are shared on WhatsApp after we confirm your order.' },
    { id: 'card', label: 'Card payment', note: 'Online card payment is not connected yet. We will contact you.' }
  ],
  demoNotice: 'Demo store: products, prices and reviews are sample content.'
};

/* Photos actually present in img/. Any image not listed here is drawn as a
   3D cake render instead, so the site never shows a broken image.
   To use real photography: put the files in img/ and list their names here. */
CK.photos = ["hero-cake.jpg", "hero-slice.jpg", "cake-1.jpg", "cake-10.jpg", "cake-11.jpg", "cake-12.jpg", "cake-13.jpg", "cake-14.jpg", "cake-15.jpg", "cake-16.jpg", "cake-17.jpg", "cake-18.jpg", "cake-19.jpg", "cake-2.jpg", "cake-21.jpg", "cake-23.jpg", "cake-24.jpg", "cake-25.jpg", "cake-26.jpg", "cake-28.jpg", "cake-29.jpg", "cake-3.jpg", "cake-30.jpg", "cake-31.jpg", "cake-32.jpg", "cake-33.jpg", "cake-35.jpg", "cake-36.jpg", "cake-37.jpg", "cake-38.jpg", "cake-39.jpg", "cake-4.jpg", "cake-40.jpg", "cake-42.jpg", "cake-43.jpg", "cake-5.jpg", "cake-6.jpg", "cake-7.jpg", "cake-8.jpg", "cake-9.jpg", "final.jpg", "hero-1.jpg", "hero-2.jpg", "hero-3.jpg"];
/* slot name -> photo file (stock photos from Unsplash, Unsplash licence) */
CK.alias = {"intro-1.jpg": "cake-11.jpg","intro-2.jpg": "cake-35.jpg","story-1.jpg": "cake-36.jpg","story-2.jpg": "cake-33.jpg","story-3.jpg": "cake-37.jpg","craft-1.jpg": "cake-30.jpg","craft-2.jpg": "cake-14.jpg","craft-3.jpg": "cake-5.jpg","craft-4.jpg": "cake-28.jpg","custom-1.jpg": "cake-8.jpg","custom-2.jpg": "cake-17.jpg","custom-3.jpg": "cake-6.jpg","col-birthday.jpg": "cake-24.jpg","col-wedding.jpg": "cake-31.jpg","col-custom.jpg": "cake-29.jpg","col-signature.jpg": "cake-16.jpg","col-chocolate.jpg": "cake-18.jpg","col-gifts.jpg": "cake-43.jpg","col-desserts.jpg": "cake-2.jpg","col-seasonal.jpg": "cake-14.jpg","ig-1.jpg": "cake-13.jpg","ig-2.jpg": "cake-10.jpg","ig-3.jpg": "cake-7.jpg","ig-4.jpg": "cake-42.jpg","ig-5.jpg": "cake-9.jpg","ig-6.jpg": "cake-19.jpg","about-1.jpg": "cake-5.jpg","about-2.jpg": "cake-21.jpg","journal-1.jpg": "cake-4.jpg","journal-2.jpg": "cake-39.jpg","journal-3.jpg": "cake-15.jpg","design-strawberries.jpg": "cake-37.jpg","design-berries.jpg": "cake-36.jpg","design-flowers.jpg": "cake-4.jpg","design-rosettes.jpg": "cake-24.jpg","design-macarons.jpg": "cake-12.jpg","design-gold.jpg": "cake-38.jpg","design-sprinkles.jpg": "cake-11.jpg","design-cherries.jpg": "cake-23.jpg","strawberry-1.jpg": "cake-16.jpg","strawberry-2.jpg": "cake-33.jpg","ganache-1.jpg": "cake-23.jpg","ganache-2.jpg": "cake-39.jpg","fig-1.jpg": "cake-14.jpg","fig-2.jpg": "cake-6.jpg","cookies-1.jpg": "cake-28.jpg","cookies-2.jpg": "cake-19.jpg","wedding-1.jpg": "cake-15.jpg","wedding-2.jpg": "cake-1.jpg","caramel-1.jpg": "cake-38.jpg","caramel-2.jpg": "cake-32.jpg","confetti-1.jpg": "cake-11.jpg","berry-1.jpg": "cake-36.jpg","fraisier-1.jpg": "cake-26.jpg","dates-1.jpg": "cake-40.jpg","giftbox-1.jpg": "cake-43.jpg","cupcakes-1.jpg": "cake-13.jpg"};

CK.categories = [
  { id: 'birthday', name: 'Birthday cakes', blurb: 'Joyful, personal and made for the candle moment.', cfg: { top: 'sprinkles', frost: '#f3d6d6', drip: '#7a3b2e', msg: 'Happy Birthday' } },
  { id: 'wedding', name: 'Wedding & engagement', blurb: 'Tiered, quiet and elegant, finished by hand.', cfg: { tiers: 3, top: 'flowers', frost: '#f2e4d3' } },
  { id: 'custom', name: 'Custom cakes', blurb: 'Your idea, sketched with us and baked to order.', cfg: { top: 'rosettes', frost: '#ead4d0' } },
  { id: 'signature', name: 'Signature cakes', blurb: 'The recipes we are proudest of.', cfg: { top: 'strawberries', frost: '#f2e4d3' } },
  { id: 'desserts', name: 'Celebration desserts', blurb: 'Cupcakes, jars and petit gâteaux for sharing.', cfg: { top: 'cherries', frost: '#f3e6d8' } },
  { id: 'chocolate', name: 'Chocolate treats', blurb: 'Ganache, truffles and chocolate-coated dates.', cfg: { top: 'gold', frost: '#3b2219', drip: '#2a1711', sponge: '#4a2a1f' } },
  { id: 'gifts', name: 'Gift boxes', blurb: 'Boxed sweetness, wrapped and ready to give.', cfg: { top: 'macarons', frost: '#f1e8dc' } },
  { id: 'seasonal', name: 'Seasonal collection', blurb: 'Limited bakes for Eid, winter and the holidays.', cfg: { top: 'berries', frost: '#f6efe6', drip: '#9b1d2a' } }
];

CK.sizes = [
  { id: 'half', label: '0.5 kg', serves: '4 to 6', mult: 0.6 },
  { id: 'one', label: '1 kg', serves: '8 to 10', mult: 1 },
  { id: 'two', label: '2 kg', serves: '16 to 20', mult: 1.85 },
  { id: 'three', label: '3 kg', serves: '25 to 30', mult: 2.6 }
];

CK.flavours = ['Vanilla bean', 'Belgian chocolate', 'Red velvet', 'Strawberry cream', 'Pistachio rose', 'Salted caramel', 'Lotus biscoff', 'Coffee walnut'];
CK.fillings = ['Fresh cream', 'Chocolate ganache', 'Strawberry compote', 'Salted caramel', 'Pistachio praline', 'Cream cheese'];
CK.frostings = ['Swiss meringue buttercream', 'Whipped cream', 'Chocolate ganache', 'Cream cheese', 'Fondant finish'];

/* cfg drives the 3D render used on product pages and as an image fallback.
   photo: file names in img/ (first = main). Leave [] to use the 3D render. */
CK.products = [
  { id: 'strawberry-cloud', name: 'Strawberry Cloud', cats: ['signature', 'birthday'], price: 4800, stock: 'in', featured: true,
    desc: 'Vanilla bean sponge, fresh strawberries and whipped mascarpone cream.',
    long: 'Three layers of soft vanilla bean sponge, brushed with strawberry syrup and filled with whipped mascarpone and fresh strawberry compote. Finished with a smooth buttercream coat and hand-picked berries.',
    photo: ['strawberry-1.jpg', 'strawberry-2.jpg'],
    cfg: { sponge: '#f3dcae', cream: '#fff6ec', frost: '#f2e4d3', top: 'strawberries', drip: null } },
  { id: 'midnight-ganache', name: 'Midnight Ganache', cats: ['chocolate', 'signature'], price: 5200, stock: 'in', featured: true,
    desc: 'Dark chocolate sponge layered with silky 70% ganache.',
    long: 'Our darkest cake: moist cocoa sponge, 70% Belgian chocolate ganache and a glossy mirror drip, crowned with gold-dusted chocolate shards.',
    photo: ['ganache-1.jpg', 'ganache-2.jpg'],
    cfg: { sponge: '#4a2a1f', cream: '#6b3d2a', frost: '#3b2219', drip: '#22130e', top: 'gold' } },
  { id: 'fig-honey', name: 'Fig & Honey Naked Cake', cats: ['signature', 'wedding', 'seasonal'], price: 5600, stock: 'in', featured: true,
    desc: 'Honey sponge, mascarpone cream, fresh figs and florals.',
    long: 'Soft honey and vanilla sponge layered with whipped mascarpone, left semi-naked to show the layers, and dressed with fresh figs, berries and seasonal flowers.',
    photo: ['fig-1.jpg', 'fig-2.jpg'],
    cfg: { sponge: '#cfd39a', cream: '#f5e3e0', frost: '#efe7d2', top: 'flowers', drip: null } },
  { id: 'cookies-cream', name: 'Cookies & Cream Drip', cats: ['birthday', 'signature'], price: 4600, stock: 'in', featured: true,
    desc: 'Vanilla sponge, cookie cream and a dark chocolate drip.',
    long: 'Vanilla sponge layered with crushed chocolate-cookie cream, coated in silky buttercream and finished with a glossy dark chocolate drip and whole cookies on top.',
    photo: ['cookies-1.jpg', 'cookies-2.jpg'],
    cfg: { sponge: '#9e2430', cream: '#f5eadd', frost: '#f5eadd', top: 'rosettes', drip: null } },
  { id: 'ivory-tiered', name: 'Ivory Three-Tier', cats: ['wedding'], price: 28000, stock: 'order', featured: true,
    desc: 'A three-tier wedding cake with fresh-looking sugar florals.',
    long: 'Three tiers of your chosen flavours, finished in smooth ivory buttercream and cascading sugar florals. Booked by consultation; final price depends on servings and design.',
    photo: ['wedding-1.jpg', 'wedding-2.jpg'],
    cfg: { tiers: 3, sponge: '#f3dcae', cream: '#fff6ec', frost: '#f2e4d3', top: 'flowers', drip: null } },
  { id: 'caramel-crown', name: 'Salted Caramel Crown', cats: ['signature', 'desserts'], price: 4900, stock: 'in', featured: true,
    desc: 'Brown butter sponge, salted caramel and a golden drip.',
    long: 'Brown butter sponge with layers of house-made salted caramel and caramel buttercream, finished with a golden caramel drip and toasted meringue kisses.',
    photo: ['caramel-1.jpg', 'caramel-2.jpg'],
    cfg: { sponge: '#e2b878', cream: '#f2d3a2', frost: '#f6e6cf', drip: '#b8742a', top: 'macarons' } },
  { id: 'birthday-confetti', name: 'Confetti Birthday', cats: ['birthday'], price: 4200, stock: 'in',
    desc: 'Funfetti vanilla sponge with sprinkles and a chocolate drip.',
    long: 'A cheerful vanilla confetti sponge with whipped vanilla buttercream, a chocolate drip and colourful sprinkles. Add a name and message at checkout.',
    photo: ['confetti-1.jpg'],
    cfg: { sponge: '#f6e3b4', cream: '#fff6ec', frost: '#f3d6d6', drip: '#5a2e22', top: 'sprinkles', msg: 'Happy Birthday' } },
  { id: 'berry-chantilly', name: 'Berry Chantilly', cats: ['seasonal', 'desserts'], price: 5000, stock: 'low',
    desc: 'Light chiffon, chantilly cream and mixed berries.',
    long: 'Featherlight chiffon sponge, chantilly cream and a medley of strawberries, blueberries and raspberries. A seasonal favourite while berries are at their best.',
    photo: ['berry-1.jpg'],
    cfg: { sponge: '#f5e2b8', cream: '#f4e8da', frost: '#f2e4d3', drip: '#8f1d2c', top: 'berries' } },
  { id: 'strawberry-fraisier', name: 'Strawberry Fraisier', cats: ['desserts', 'seasonal'], price: 4700, stock: 'in',
    desc: 'French génoise, crème mousseline and a ring of fresh strawberries.',
    long: 'A classic French fraisier: light génoise, vanilla crème mousseline and halved fresh strawberries around the edge, topped with a thin strawberry glaze.',
    photo: ['fraisier-1.jpg'],
    cfg: { sponge: '#d9a66b', cream: '#f0d3a8', frost: '#f4e4cc', drip: '#9a5b25', top: 'rosettes' } },
  { id: 'chocolate-dates', name: 'Chocolate-Coated Dates', cats: ['chocolate', 'gifts', 'seasonal'], price: 3200, stock: 'in',
    desc: 'Ajwa dates stuffed with almonds and dipped in dark chocolate.',
    long: 'Premium dates stuffed with roasted almonds or pistachios and dipped in dark and white chocolate. Boxed in 16 or 24 pieces.',
    photo: ['dates-1.jpg'], unit: 'box of 16',
    cfg: { sponge: '#4a2a1f', cream: '#6b3d2a', frost: '#2e1a13', drip: null, top: 'gold' } },
  { id: 'signature-gift-box', name: 'Signature Gift Box', cats: ['gifts'], price: 3800, stock: 'in',
    desc: 'Mini cakes, macarons and truffles in a keepsake box.',
    long: 'A curated keepsake box of four petit gâteaux, six macarons and chocolate truffles, finished with a ribbon and a handwritten card.',
    photo: ['giftbox-1.jpg'], unit: 'per box',
    cfg: { sponge: '#f3dcae', cream: '#fff6ec', frost: '#ead4d0', drip: null, top: 'macarons' } },
  { id: 'cupcake-dozen', name: 'Buttercream Cupcakes', cats: ['desserts', 'birthday', 'gifts'], price: 2600, stock: 'in',
    desc: 'Twelve cupcakes piped like a flower bouquet.',
    long: 'Twelve moist cupcakes in your choice of flavour, piped with buttercream flowers and arranged like a bouquet in a gift box.',
    photo: ['cupcakes-1.jpg'], unit: 'per dozen',
    cfg: { sponge: '#f3dcae', cream: '#fff6ec', frost: '#f1c6cc', drip: null, top: 'rosettes' } }
];

CK.reviews = [ // DEMO reviews — replace with real customer reviews
  { name: 'Demo customer', city: 'Islamabad', stars: 5, text: 'Sample review: the cake looked exactly like the reference picture and tasted even better.' },
  { name: 'Demo customer', city: 'Rawalpindi', stars: 5, text: 'Sample review: delivered on time, beautifully boxed, and the strawberries were so fresh.' },
  { name: 'Demo customer', city: 'Bahria Town', stars: 5, text: 'Sample review: our wedding cake was the centre of the evening. Guests kept asking where it was from.' }
];

CK.journal = [
  { id: 'choosing-cake-size', title: 'How to choose the right cake size', tag: 'Guides', mins: 4, img: 'journal-1.jpg',
    body: ['A simple rule: plan one generous slice per guest, plus a few extra for second helpings. A 1 kg cake serves eight to ten people, and a 2 kg cake serves sixteen to twenty.', 'For tiered cakes, servings depend on the height and diameter of each tier. Tell us your guest count and we will suggest the right structure.', 'If the cake is mainly for photographs, a smaller decorated cake with a matching sheet cake in the kitchen keeps costs down without losing the moment.'] },
  { id: 'storing-cream-cakes', title: 'Keeping a cream cake perfect at home', tag: 'Care', mins: 3, img: 'journal-2.jpg',
    body: ['Fresh cream and buttercream cakes should go into the fridge as soon as they arrive. Take the cake out about thirty minutes before cutting so the sponge softens and the flavours open up.', 'Keep it away from strong smells, and cover cut sides with cling film. Most of our cakes are best within two days.'] },
  { id: 'wedding-cake-trends', title: 'Wedding cake ideas we love this season', tag: 'Inspiration', mins: 5, img: 'journal-3.jpg',
    body: ['Quiet luxury is everywhere: ivory buttercream, textured palette-knife finishes and a single cascade of florals.', 'Couples are also choosing a different flavour for each tier, so every guest finds a favourite. Pistachio rose and salted caramel are leading the way.'] }
];

CK.faq = [
  ['Ordering', 'How far in advance should I order?', 'Most cakes need at least two days. Custom and tiered cakes need one to two weeks, and wedding cakes are best booked a month ahead.'],
  ['Ordering', 'Can I order on WhatsApp?', 'Yes. Every cart and custom design can be sent to us as a WhatsApp message with all the details filled in.'],
  ['Customisation', 'Can you copy a design from a picture?', 'We can use your picture as inspiration and recreate the feel of it in our own handcrafted style. Upload it in the cake designer.'],
  ['Cake sizes', 'How many people does each size serve?', '0.5 kg serves 4 to 6, 1 kg serves 8 to 10, 2 kg serves 16 to 20 and 3 kg serves 25 to 30.'],
  ['Flavours', 'Which flavours do you offer?', 'Vanilla bean, Belgian chocolate, red velvet, strawberry cream, pistachio rose, salted caramel, lotus biscoff and coffee walnut.'],
  ['Delivery', 'Where do you deliver?', 'Across Rawalpindi and Islamabad. Delivery fees depend on the area and are shown at checkout. Pick-up is also available.'],
  ['Advance booking', 'Do you take bookings for events?', 'Yes. Weddings, corporate events and large orders are booked with an advance payment to reserve the date.'],
  ['Cancellation', 'Can I cancel or change my order?', 'Changes are free up to 48 hours before delivery. Please see the cancellation and refund policy for details.'],
  ['Payments', 'How can I pay?', 'Cash on delivery or bank transfer. Online card payments will be added soon; no payment is taken on this website yet.'],
  ['Storage', 'How should I store my cake?', 'Refrigerate fresh cream and buttercream cakes, and bring them to room temperature for about 30 minutes before serving.']
];
