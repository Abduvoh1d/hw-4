import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

let users = [
    { id: 1, name: "Asad", age: 12 },
    { id: 2, name: "Komol", age: 15 }
];

let products = [
    { id: 1, title: "Mouse", price: 100 },
    { id: 2, title: "Keyboard", price: 200 }
];


app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
});

app.post('/users', (req, res) => {
    const { name, age } = req.body;

    if (!age || age < 1) {
      return res.status(400).json({ error: 'Invalid age' });
    }

    if (!name || name.length < 3) {
      return res.status(400).json({ error: 'Invalid name' });
    }
    

    const newUser = {
      id: Date.now(),
      name,
      age
    };

    users.push(newUser);
    res.status(201).json(newUser);
});

app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));
    if (!user) return res.status(404).json({ error: 'User not found' });

    const { name, age } = req.body;

    if (!age || age < 1) {
      return res.status(400).json({ error: 'Invalid age' });
    }

    if (!name || name.length < 3) {
      return res.status(400).json({ error: 'Invalid name' });
    }
    

    user.name = name;
    user.age = age;

    res.json(user);
});

app.delete('/users/:id', (req, res) => {
    users = users.filter(u => u.id !== Number(req.params.id));
    res.json({ message: 'User deleted' });
});


app.get('/users/error', (req, res, next) => {
    next(new Error('Users error test'));
});



app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
});

app.post('/products', (req, res) => {
    const { title, price } = req.body;


    if (!title || title.length < 3) {
      return res.status(400).json({ error: 'Invalid title' });
    }
    if (!price || price <= 0) {
      return res.status(400).json({ error: 'Invalid price' });
    }


    const newProduct = {
      id: Date.now(),
      title,
      price
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const { title, price } = req.body;

    if (!title || title.length < 3) {
      return res.status(400).json({ error: 'Invalid title' });
    }
    if (!price || price <= 0) {
      return res.status(400).json({ error: 'Invalid price' });
    }

    product.title = title;
    product.price = price;

    res.json(product);
});


app.delete('/products/:id', (req, res) => {
    products = products.filter(p => p.id !== Number(req.params.id));
    res.json({ message: 'Product deleted' });
});



app.get('/products/error', (req, res, next) => {
   next(new Error('Products error test'));
});


app.use((err, req, res, next) => {
   res.status(500).json({ error: err.message });
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
