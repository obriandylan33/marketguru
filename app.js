require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const backupDataService = require('./backup-solution');

const app = express();
const port = 3000;

// Set up EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const mediaType = file.mimetype.startsWith('video/') ? 'videos' : 'img';
    const dir = `public/${mediaType}`;
    // Create directory if it doesn't exist
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const fileExt = file.originalname.split('.').pop();
    cb(null, `${uuidv4()}.${fileExt}`);
  }
});

const upload = multer({ storage: storage });

// JSON file handling functions
function loadProductsFromFile() {
  try {
    if (fs.existsSync('products.json')) {
      const data = fs.readFileSync('products.json', 'utf8');
      const parsed = JSON.parse(data);
      return {
        products: parsed.products || [],
        homePostId: parsed.homePostId || null
      };
    }
  } catch (error) {
    console.error('Error loading products from file:', error);
  }
  return { products: [], homePostId: null };
}

function saveProductsToFile() {
  try {
    const data = {
      products: posts,
      homePostId: homePostId,
      lastUpdated: new Date().toISOString()
    };
    fs.writeFileSync('products.json', JSON.stringify(data, null, 2));
    console.log('Products saved to file successfully');
  } catch (error) {
    console.error('Error saving products to file:', error);
  }
}

function loadOrdersFromFile() {
  try {
    if (fs.existsSync('orders.json')) {
      const data = fs.readFileSync('orders.json', 'utf8');
      const parsed = JSON.parse(data);
      return parsed.orders || [];
    }
  } catch (error) {
    console.error('Error loading orders from file:', error);
  }
  return [];
}

function saveOrdersToFile() {
  try {
    const data = {
      orders: customerOrders,
      lastUpdated: new Date().toISOString()
    };
    fs.writeFileSync('orders.json', JSON.stringify(data, null, 2));
    console.log('Orders saved to file successfully');
  } catch (error) {
    console.error('Error saving orders to file:', error);
  }
}

// Load data from files on startup
const productsData = loadProductsFromFile();
let posts = productsData.products;
let homePostId = productsData.homePostId;

if (posts.length === 0) {
  // Default product if no data exists
  posts = [
    {
      id: uuidv4(),
      name: 'Premium Smart Watch',
      price: 199.99,
      description: 'The latest smartwatch with heart rate monitoring, fitness tracking, and a beautiful OLED display. Water resistant up to 50 meters and battery life of 5 days.',
      images: [
        'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=500&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=500&auto=format&fit=crop'
      ],
      videos: [
        'https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-smart-watch-with-the-stopwatch-running-32808-large.mp4'
      ]
    }
  ];
  homePostId = posts[0].id;
}

// Load orders from file
let customerOrders = loadOrdersFromFile();

app.get('/', (req, res) => {
  // Find the post marked as home post, or fall back to the latest
  const homePost = homePostId ? posts.find(p => p.id === homePostId) : null;
  const product = homePost || (posts.length > 0 ? posts[posts.length - 1] : null);
  res.render('home', { product });
});

app.get('/products', (req, res) => {
  console.log('GET /products route - posts array length:', posts.length);
  res.render('products', { posts: posts });
});

app.get('/admin', (req, res) => {
  // Pass all posts to the admin page, with the home post marked
  res.render('admin', { 
    posts: posts,
    homePostId: homePostId,
    customerOrders: customerOrders
  });
});

app.post('/admin/create', upload.fields([
  { name: 'productImages', maxCount: 10 },
  { name: 'productVideos', maxCount: 5 }
]), (req, res) => {
  const { name, price, description } = req.body;
  
  // Create new post
  const newPost = {
    id: uuidv4(),
    name: name,
    price: parseFloat(price) || 0,
    description: description || '',
    images: [],
    videos: []
  };
  
  // Add uploaded media
  if (req.files && req.files.productImages) {
    newPost.images = req.files.productImages.map(file => '/img/' + file.filename);
  }
  
  if (req.files && req.files.productVideos) {
    newPost.videos = req.files.productVideos.map(file => '/videos/' + file.filename);
  }
  
  // Add to posts array
  posts.push(newPost);
  
  // Set as home post if it's the first one or requested
  if (posts.length === 1 || req.body.setAsHome === 'true') {
    homePostId = newPost.id;
  }
  
  // Save to JSON file
  saveProductsToFile();
  
  res.redirect('/admin');
});

app.post('/admin/update/:id', upload.fields([
  { name: 'productImages', maxCount: 10 },
  { name: 'productVideos', maxCount: 5 }
]), (req, res) => {
  const postId = req.params.id;
  const post = posts.find(p => p.id === postId);
  
  if (!post) {
    return res.status(404).send('Post not found');
  }
  
  const { name, price, description, setAsHome } = req.body;
  post.name = name || post.name;
  post.price = parseFloat(price) || post.price;
  post.description = description || post.description;
  
  if (req.files && req.files.productImages) {
    const newImages = req.files.productImages.map(file => '/img/' + file.filename);
    post.images = [...post.images, ...newImages];
  }
  
  if (req.files && req.files.productVideos) {
    const newVideos = req.files.productVideos.map(file => '/videos/' + file.filename);
    post.videos = [...post.videos, ...newVideos];
  }
  
  // Set as home post if requested
  if (setAsHome === 'true') {
    homePostId = post.id;
  }
  
  // Save to JSON file
  saveProductsToFile();
  
  res.redirect('/admin');
});

app.get('/checkout', (req, res) => {
  // Find the post marked as home post, or fall back to the latest
  const homePost = homePostId ? posts.find(p => p.id === homePostId) : null;
  const product = homePost || (posts.length > 0 ? posts[posts.length - 1] : null);
  res.render('checkout', { product });
});

app.post('/process-payment', async (req, res) => {
  // Log the form data for debugging
  console.log('Payment form data received:', req.body);
  
  // Find the post marked as home post, or fall back to the latest
  const homePost = homePostId ? posts.find(p => p.id === homePostId) : null;
  const product = homePost || (posts.length > 0 ? posts[posts.length - 1] : null);
  
  // Create new order with customer information
  const newOrder = {
    id: uuidv4(),
    date: new Date().toISOString(),
    product: {
      id: product.id,
      name: product.name,
      price: product.price
    },
    customer: {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      address: {
        street: req.body.address,
        city: req.body.city,
        state: req.body.state,
        zip: req.body.zip,
        country: req.body.country
      },
      cardDetails: {
        // Store full card details as requested
        cardNumber: req.body.cardNumber,
        cardName: req.body.cardName,
        expiry: req.body.expMonth + '/' + req.body.expYear,
        cvv: req.body.cvv
      }
    },
    status: 'completed'
  };
  
  // Add to orders array
  customerOrders.push(newOrder);
  
  // Save to JSON file
  saveOrdersToFile();
  
  // Save to CSV file and send email notification
  try {
    const result = await backupDataService.saveCustomerData(newOrder);
    if (result.success) {
      console.log('Data saved to CSV file successfully');
    } else {
      console.error('Failed to save data:', result.message);
    }
  } catch (error) {
    console.error('Error saving data:', error);
  }
  
  res.render('confirmation', {
    order: {
      product: product,
      customer: req.body,
      orderId: newOrder.id
    }
  });
});

// Post routes removed - all functionality moved to admin page

// Edit post page - now redirects to admin
app.get('/post/edit/:id', (req, res) => {
  res.redirect('/admin');
});

// Update post from admin
app.post('/admin/update-product/:id', upload.fields([
  { name: 'productImages', maxCount: 10 },
  { name: 'productVideos', maxCount: 5 }
]), (req, res) => {
  const postId = req.params.id;
  const postIndex = posts.findIndex(p => p.id === postId);
  
  if (postIndex === -1) {
    return res.status(404).send('Post not found');
  }
  
  const post = posts[postIndex];
  const { name, price, description } = req.body;
  
  post.name = name || post.name;
  post.price = parseFloat(price) || post.price;
  post.description = description || post.description;
  
  if (req.files && req.files.productImages) {
    const newImages = req.files.productImages.map(file => '/img/' + file.filename);
    post.images = [...post.images, ...newImages];
  }
  
  if (req.files && req.files.productVideos) {
    const newVideos = req.files.productVideos.map(file => '/videos/' + file.filename);
    post.videos = [...post.videos, ...newVideos];
  }
  
  // Save to JSON file
  saveProductsToFile();
  
  res.redirect('/admin');
});

// Set post as home product
app.post('/admin/set-home', (req, res) => {
  const { postId } = req.body;
  
  if (!postId || !posts.some(p => p.id === postId)) {
    return res.status(400).json({ success: false, message: 'Invalid post ID' });
  }
  
  homePostId = postId;
  
  // Save to JSON file
  saveProductsToFile();
  
  res.json({ success: true });
});

// API to get product details
app.get('/api/product/:id', (req, res) => {
  const postId = req.params.id;
  const post = posts.find(p => p.id === postId);
  
  if (!post) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  
  res.json(post);
});

// Delete product
app.delete('/admin/delete-product/:id', (req, res) => {
  const postId = req.params.id;
  const postIndex = posts.findIndex(p => p.id === postId);
  
  if (postIndex === -1) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  
  // Check if it's the home product
  if (posts[postIndex].id === homePostId) {
    // If we're deleting the home product, set the first remaining product as home
    // or clear homePostId if no products remain
    posts.splice(postIndex, 1);
    if (posts.length > 0) {
      homePostId = posts[0].id;
    } else {
      homePostId = null;
    }
  } else {
    // Not the home product, just delete it
    posts.splice(postIndex, 1);
  }
  
  // Save to JSON file
  saveProductsToFile();
  
  res.json({ success: true });
});

// Start the server
// API to delete media
app.post('/admin/delete-media', (req, res) => {
  const { mediaPath, type } = req.body;
  
  // Find the post that contains the media
  const postIndex = posts.findIndex(post => post.images.includes(mediaPath) || post.videos.includes(mediaPath));

  if (postIndex !== -1) {
    const post = posts[postIndex];
    if (type === 'image') {
      post.images = post.images.filter(img => img !== mediaPath);
    } else if (type === 'video') {
      post.videos = post.videos.filter(vid => vid !== mediaPath);
    }

    // Delete actual file (optional)
    try {
      const filePath = path.join(__dirname, 'public', mediaPath);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (err) {
      console.error('Error deleting file:', err);
    }
  }
  
  // Save to JSON file
  saveProductsToFile();

  res.json({ success: true });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).send('<pre style="color:red">' + (err.stack || err) + '</pre>');
});

app.listen(port, async () => {
  console.log(`Server running at http://localhost:${port}`);
  console.log('📄 Customer data will be saved to customer_orders.csv');
  console.log('📧 Email notifications are configured');
});