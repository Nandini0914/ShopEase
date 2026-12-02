
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Search,
  ShoppingBag,
  Heart,
  Star,
  ArrowRight,
  X,
  Plus,
  Minus,
  Trash2,
  Menu,
  Sparkles,
  ShieldCheck,
  Truck,
  Headphones
} from "lucide-react";
import {
  addItem,
  changeQuantity,
  removeItem,
  toggleCart
} from "./store.js";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const fallback = [
  {
    _id: "p1",
    name: "Studio Wireless Headphones",
    description: "Immersive sound, soft ear cushions and all-day battery life.",
    price: 3499,
    category: "Electronics",
    brand: "SoundCore",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
    stock: 24,
    rating: 4.8
  },
  {
    _id: "p2",
    name: "Everyday Minimal Sneakers",
    description: "Clean everyday sneakers with a comfortable cushioned sole.",
    price: 2299,
    category: "Fashion",
    brand: "Northline",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    stock: 18,
    rating: 4.6
  },
  {
    _id: "p3",
    name: "Modern Desk Lamp",
    description: "A warm adjustable lamp for focused work and relaxed evenings.",
    price: 1599,
    category: "Home",
    brand: "Luma",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
    stock: 31,
    rating: 4.7
  },
  {
    _id: "p4",
    name: "Classic Analog Watch",
    description: "A timeless minimalist watch with a stainless steel finish.",
    price: 4199,
    category: "Accessories",
    brand: "Aster",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
    stock: 12,
    rating: 4.5
  },
  {
    _id: "p5",
    name: "Compact Travel Backpack",
    description: "A lightweight everyday backpack with practical compartments.",
    price: 1899,
    category: "Fashion",
    brand: "Roam",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
    stock: 20,
    rating: 4.4
  },
  {
    _id: "p6",
    name: "Portable Bluetooth Speaker",
    description: "Room-filling portable audio in a compact water-resistant design.",
    price: 2799,
    category: "Electronics",
    brand: "SoundCore",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900",
    stock: 16,
    rating: 4.7
  },
  {
    _id: "p7",
    name: "Ceramic Coffee Set",
    description: "A simple ceramic cup set for slow mornings and coffee breaks.",
    price: 999,
    category: "Home",
    brand: "Clay & Co",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=900",
    stock: 40,
    rating: 4.3
  },
  {
    _id: "p8",
    name: "Everyday Sunglasses",
    description: "Lightweight frames with a versatile modern silhouette.",
    price: 1299,
    category: "Accessories",
    brand: "Aster",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900",
    stock: 28,
    rating: 4.5
  }
];

const money = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(n);

export default function App() {
  const dispatch = useDispatch();
  const { items, open } = useSelector((s) => s.cart);

  const [products, setProducts] = useState(fallback);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [selected, setSelected] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    fetch(`${API}/products`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        if (data.products?.length) {
          setProducts(data.products);
        }
      })
      .catch(() => {});
  }, []);

  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Home",
    "Accessories"
  ];

  const filtered = useMemo(() => {
    let result = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        `${p.name} ${p.brand || ""} ${p.description}`
          .toLowerCase()
          .includes(query.toLowerCase())
    );

    if (sort === "priceLow") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "priceHigh") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, query, category, sort]);

  const count = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const add = (product) => {
    dispatch(addItem(product));
    setNotice(`${product.name} added to your bag`);

    window.setTimeout(() => setNotice(""), 2200);
  };

  return (
    <div className="app-shell">

      <div className="announcement">
        <Sparkles size={14} />
        Thoughtful finds. Everyday favourites.
        <span>Free shipping on orders over ₹2,999</span>
      </div>

      <header className="header">

        <button
          className="icon-btn mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle menu"
        >
          <Menu />
        </button>

        <a className="brand" href="#">
          <span className="brand-mark">S</span>
          shop<span>ease</span>
        </a>

        <nav className={mobileMenu ? "nav nav-open" : "nav"}>
          <a href="#shop" onClick={() => setMobileMenu(false)}>
            Shop
          </a>
          <a href="#collections" onClick={() => setMobileMenu(false)}>
            Collections
          </a>
          <a href="#about" onClick={() => setMobileMenu(false)}>
            Our story
          </a>
        </nav>

        <div className="header-actions">

          <label className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
            />
          </label>

          <button className="icon-btn" aria-label="Wishlist">
            <Heart />
          </button>

          <button
            className="bag-btn"
            onClick={() => dispatch(toggleCart(true))}
          >
            <ShoppingBag size={19} />
            <span>Bag</span>
            <b>{count}</b>
          </button>

        </div>
      </header>

      <main>

        <section className="hero">

          <div className="hero-copy">
            <p className="eyebrow">
              <span /> THE EVERYDAY EDIT
            </p>

            <h1>
              Good things.
              <br />
              <em>Great living.</em>
            </h1>

            <p className="hero-text">
              A considered collection of things you'll love to use,
              wear and keep.
            </p>

            <a className="primary-btn" href="#shop">
              Explore the collection
              <ArrowRight size={17} />
            </a>

            <div className="hero-note">
              <span>✦</span> Curated for your everyday
            </div>
          </div>

          <div className="hero-art">
            <img
              src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1400"
              alt="Curated lifestyle collection"
            />

            <div className="hero-stamp">
              THE
              <br />
              GOOD
              <br />
              EDIT <span>✳</span>
            </div>

            <div className="hero-caption">
              Objects with a little more thought.
            </div>
          </div>

        </section>

        <section className="benefits" id="about">

          <div>
            <Truck />
            <span>
              <b>Easy delivery</b>
              <small>Across India</small>
            </span>
          </div>

          <div>
            <ShieldCheck />
            <span>
              <b>Secure shopping</b>
              <small>Your details stay safe</small>
            </span>
          </div>

          <div>
            <Headphones />
            <span>
              <b>Here to help</b>
              <small>Friendly customer support</small>
            </span>
          </div>

        </section>

        <section className="shop-section" id="shop">

          <div className="section-heading">

            <div>
              <p className="eyebrow">
                A LITTLE SOMETHING FOR YOU
              </p>

              <h2>
                Shop the edit<span>.</span>
              </h2>

              <p className="muted">
                Useful, beautiful, and made for real life.
              </p>
            </div>

            <div className="sort-wrap">
              <span>Sort by</span>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="priceLow">Price: low to high</option>
                <option value="priceHigh">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>

          </div>

          <div className="category-row" id="collections">
            {categories.map((c) => (
              <button
                key={c}
                className={category === c ? "category active" : "category"}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="results-line">
            <span>{filtered.length} products</span>
            <span>Designed for everyday moments</span>
          </div>

          <div className="product-grid">

            {filtered.map((p, i) => (
              <article className="product-card" key={p._id}>

                <button
                  className="product-image"
                  onClick={() => setSelected(p)}
                >
                  <img
                    src={p.image || fallback[i % fallback.length].image}
                    alt={p.name}
                  />

                  <span className="product-tag">
                    {i === 0 ? "BESTSELLER" : p.category.toUpperCase()}
                  </span>

                  <span className="quick-view">
                    Quick view <ArrowRight size={14} />
                  </span>
                </button>

                <div className="product-info">

                  <div className="product-meta">
                    <span>{p.brand || p.category}</span>

                    <span className="rating">
                      <Star size={13} fill="currentColor" />
                      {p.rating || 4.5}
                    </span>
                  </div>

                  <button
                    className="product-name"
                    onClick={() => setSelected(p)}
                  >
                    {p.name}
                  </button>

                  <div className="product-bottom">
                    <b>{money(p.price)}</b>

                    <button
                      className="add-btn"
                      onClick={() => add(p)}
                    >
                      <Plus size={16} /> Add
                    </button>
                  </div>

                </div>
              </article>
            ))}

          </div>

          {filtered.length === 0 && (
            <div className="empty-state">
              No products found. Try another search.
            </div>
          )}

        </section>

        <section className="newsletter">

          <div>
            <p className="eyebrow">A NOTE FROM US</p>
            <h2>Good finds, in your inbox.</h2>
            <p>
              Get the latest edits, little discoveries and occasional treats.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setNotice("Thanks for joining our list!");
              e.target.reset();
              window.setTimeout(() => setNotice(""), 2500);
            }}
          >
            <input
              type="email"
              placeholder="Your email address"
              required
            />

            <button className="primary-btn">
              Count me in <ArrowRight size={16} />
            </button>
          </form>

        </section>

      </main>

      <footer className="footer">

        <a className="brand" href="#">
          <span className="brand-mark">S</span>
          shop<span>ease</span>
        </a>

        <p>Make room for the good stuff.</p>

        <small>
          © 2026 ShopEase. Built as a full-stack portfolio project.
        </small>

      </footer>

      {notice && <div className="toast">{notice}</div>}

      {selected && (
        <div
          className="overlay"
          onClick={() => setSelected(null)}
        >
          <div
            className="quick-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-btn"
              onClick={() => setSelected(null)}
            >
              <X />
            </button>

            <img src={selected.image} alt={selected.name} />

            <div>
              <p className="eyebrow">
                {selected.brand || selected.category}
              </p>

              <h2>{selected.name}</h2>

              <div className="modal-rating">
                <Star size={15} fill="currentColor" />
                {selected.rating || 4.5} · Customer favourite
              </div>

              <p className="modal-desc">
                {selected.description}
              </p>

              <h3>{money(selected.price)}</h3>

              <button
                className="primary-btn full"
                onClick={() => {
                  add(selected);
                  setSelected(null);
                }}
              >
                Add to bag <ShoppingBag size={17} />
              </button>
            </div>

          </div>
        </div>
      )}

      <div
        className={open ? "cart-backdrop visible" : "cart-backdrop"}
        onClick={() => dispatch(toggleCart(false))}
      ></div>

      <aside className={open ? "cart-drawer cart-open" : "cart-drawer"}>

        <div className="cart-head">
          <div>
            <p className="eyebrow">YOUR SELECTION</p>
            <h2>Your bag ({count})</h2>
          </div>

          <button
            className="icon-btn"
            onClick={() => dispatch(toggleCart(false))}
          >
            <X />
          </button>
        </div>

        <div className="cart-items">

          {items.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={38} />
              <h3>Your bag is taking a breather.</h3>
              <p>Add something lovely to get started.</p>
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-item" key={item._id}>

                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <b>{item.name}</b>
                  <span>{money(item.price)}</span>

                  <div className="quantity">

                    <button
                      onClick={() =>
                        item.quantity === 1
                          ? dispatch(removeItem(item._id))
                          : dispatch(
                              changeQuantity({
                                id: item._id,
                                quantity: item.quantity - 1
                              })
                            )
                      }
                    >
                      <Minus size={13} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(
                          changeQuantity({
                            id: item._id,
                            quantity: item.quantity + 1
                          })
                        )
                      }
                    >
                      <Plus size={13} />
                    </button>

                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => dispatch(removeItem(item._id))}
                >
                  <Trash2 size={16} />
                </button>

              </div>
            ))
          )}

        </div>

        <div className="cart-foot">

          <div className="subtotal">
            <span>Subtotal</span>
            <b>{money(total)}</b>
          </div>

          <p>Shipping and taxes calculated at checkout.</p>

          <button
            className="primary-btn full"
            disabled={!items.length}
            onClick={() =>
              setNotice("Checkout module is the next development step.")
            }
          >
            Continue to checkout <ArrowRight size={17} />
          </button>

          <button
            className="continue-btn"
            onClick={() => dispatch(toggleCart(false))}
          >
            Continue shopping
          </button>

        </div>

      </aside>

    </div>
  );
}
