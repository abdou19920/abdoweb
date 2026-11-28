import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Bath, BedDouble, Building2, Check, CircleUserRound,
  Clock3, Heart, Home as HomeIcon, LayoutGrid, List, LocateFixed, LogOut, Menu, Moon,
  Plus, Search, Settings, SlidersHorizontal, Sun, Trash2, X, Pencil, MapPin,
  ShieldCheck, GraduationCap, Sparkles, Eye, Phone
} from 'lucide-react';
import { amenities, institutions, propertiesSeed } from './data';
import './App.css';

const AppContext = createContext(null);
const useApp = () => useContext(AppContext);
const readStore = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };

function AppProvider({ children }) {
  const [properties, setProperties] = useState(() => readStore('sakkani-properties-tunisia', propertiesSeed));
  const [favorites, setFavorites] = useState(() => readStore('sakkani-favorites', []));
  const [user, setUser] = useState(() => readStore('sakkani-user', null));
  const [theme, setTheme] = useState(() => readStore('sakkani-theme', window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  const [toast, setToast] = useState(null);

  useEffect(() => { localStorage.setItem('sakkani-properties-tunisia', JSON.stringify(properties)); }, [properties]);
  useEffect(() => { localStorage.setItem('sakkani-favorites', JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { user ? localStorage.setItem('sakkani-user', JSON.stringify(user)) : localStorage.removeItem('sakkani-user'); }, [user]);
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('sakkani-theme', JSON.stringify(theme)); }, [theme]);
  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(null), 3000); return () => clearTimeout(timer); }, [toast]);

  const toggleFavorite = (id) => setFavorites(old => old.includes(id) ? old.filter(item => item !== id) : [...old, id]);
  const notify = (message, type = 'success') => setToast({ message, type });
  const value = { properties, setProperties, favorites, toggleFavorite, user, setUser, theme, setTheme, toast, notify };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

function Logo({ light = false }) {
  return <Link className={`logo ${light ? 'logo-light' : ''}`} to="/"><span className="logo-mark"><Building2 size={19} /></span><span>Sakkani</span></Link>;
}

function Navbar() {
  const { theme, setTheme, user, setUser, notify } = useApp();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const logout = () => { setUser(null); setOpen(false); notify('You have been signed out'); navigate('/'); };
  return <>
    <header className="navbar">
      <div className="nav-inner">
        <Logo />
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/listings">Find housing</NavLink>
          <NavLink to="/about">How it works</NavLink>
          <NavLink to="/owners">For owners</NavLink>
        </nav>
        <div className="nav-actions">
          <button className="icon-button theme-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {user ? (
            <>
              <button className="profile-button" onClick={() => navigate(user.role === 'owner' ? '/owner-dashboard' : '/student-dashboard')}>
                <span className="avatar">{user.name?.charAt(0) || 'U'}</span><span>{user.name?.split(' ')[0]}</span>
              </button>
              <button className="icon-button logout-mobile" onClick={logout} aria-label="Sign out"><LogOut size={18} /></button>
            </>
          ) : (
            <><Link className="button button-ghost nav-login" to="/login">Log in</Link><Link className="button button-primary nav-register" to="/register">Sign up</Link></>
          )}
          <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
    </header>
  </>;
}

function Footer() {
  return <footer className="footer"><div className="footer-grid"><div><Logo light /><p>Comfortable student housing, close to campus.</p></div><div><h4>Explore</h4><Link to="/listings">Browse homes</Link><Link to="/about">How it works</Link><Link to="/owners">List a property</Link></div><div><h4>Company</h4><a href="#top">About Sakkani</a><a href="#top">Contact</a><a href="#top">Privacy</a></div><div><h4>Stay in the know</h4><p>Monthly housing tips and new listings.</p><div className="newsletter"><input placeholder="Email address" aria-label="Email address"/><button aria-label="Subscribe"><ArrowRight size={17}/></button></div></div></div><div className="footer-bottom"><span>© 2026 Sakkani. All rights reserved.</span><span>Made for student life</span></div></footer>;
}

function PropertyCard({ property, compact = false }) {
  const { favorites, toggleFavorite } = useApp();
  const saved = favorites.includes(property.id);
  return <article className={`property-card ${compact ? 'compact' : ''}`}>
    <div className="property-image-wrap">
      <Link to={`/property/${property.id}`}><img src={property.image} alt={property.title} className="property-image" /></Link>
      <span className={`status-badge ${property.status === 'Rented' ? 'rented' : ''}`}>{property.status}</span>
      <button className={`favorite-button ${saved ? 'saved' : ''}`} onClick={() => toggleFavorite(property.id)} aria-label={saved ? 'Remove favorite' : 'Save property'}><Heart size={18} fill={saved ? 'currentColor' : 'none'} /></button>
    </div>
    <div className="property-content">
      <div className="property-heading"><div><p className="property-location"><MapPin size={14} />{property.city} · {property.neighborhood}</p><Link to={`/property/${property.id}`}><h3>{property.title}</h3></Link></div></div>
      <div className="property-meta"><span><Building2 size={15}/>{property.type}</span><span><BedDouble size={15}/>{property.rooms} {property.rooms === 1 ? 'room' : 'rooms'}</span>{property.distance && <span><LocateFixed size={15}/>{property.distance} km</span>}</div>
      <div className="amenity-row">{property.amenities.slice(0, 3).map(item => <span key={item}>{item}</span>)}</div>
      <div className="property-footer"><div><strong>{property.price.toLocaleString()} TND</strong><span>/ month</span></div><Link className="text-link" to={`/property/${property.id}`}>View details <ArrowRight size={15}/></Link></div>
    </div>
  </article>;
}

function SearchBar({ hero = false }) {
  const [location, setLocation] = useState('');
  const [institution, setInstitution] = useState('');
  const navigate = useNavigate();
  const submit = e => { e.preventDefault(); navigate(`/listings?q=${encodeURIComponent(location)}&institution=${encodeURIComponent(institution)}`); };
  return <form className={`search-bar ${hero ? 'hero-search' : ''}`} onSubmit={submit}>
    <label><span className="search-label"><MapPin size={17}/> Location</span><input value={location} onChange={e => setLocation(e.target.value)} placeholder="City or neighborhood" /></label>
    <label><span className="search-label"><GraduationCap size={17}/> Institution</span><select value={institution} onChange={e => setInstitution(e.target.value)}><option value="">Any university</option>{institutions.map(i => <option key={i}>{i}</option>)}</select></label>
    <button className="button button-primary search-submit" type="submit"><Search size={18}/> <span>Search</span></button>
  </form>;
}

function HomePage() {
  const { properties } = useApp();
  return <><section className="hero"><div className="hero-orb orb-one"/><div className="hero-orb orb-two"/><div className="hero-inner"><div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> Trusted by 8,000+ students</span><h1>Find a place that feels<br/><em>like your next chapter.</em></h1><p>Verified student housing near your campus, in the city you love.</p><SearchBar hero /></div><div className="hero-visual"><div className="hero-image-main"><img src="https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=900&q=90" alt="Modern student apartment"/><div className="floating-card"><div className="floating-icon"><Check size={16}/></div><div><strong>Verified listing</strong><span>Ready to move in</span></div></div></div><div className="hero-stat"><strong>1,200+</strong><span>student homes</span></div></div></div></section>
    <section className="section"><div className="section-heading"><div><span className="section-kicker">Handpicked homes</span><h2>Popular student stays</h2></div><Link className="text-link" to="/listings">View all homes <ArrowRight size={16}/></Link></div><div className="property-grid">{properties.filter(p => p.status === 'Available').slice(0,3).map(p => <PropertyCard property={p} key={p.id}/>)}</div></section>
    <section className="section cities-section"><div className="section-heading"><div><span className="section-kicker">Explore Tunisia</span><h2>Popular student cities</h2></div></div><div className="city-grid">{[['Tunis','https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=700&q=85','148 homes'],['Sousse','https://images.unsplash.com/photo-1597212720412-71a6e7c0b8d6?auto=format&fit=crop&w=700&q=85','96 homes'],['Sfax','https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=700&q=85','212 homes'],['Monastir','https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=700&q=85','64 homes']].map(([city,image,count]) => <Link to={`/listings?q=${city}`} className="city-card" key={city}><img src={image} alt={city}/><div className="city-overlay"><h3>{city}</h3><span>{count}</span></div></Link>)}</div></section>
    <section className="how-section"><div className="section"><div className="section-heading centered"><div><span className="section-kicker">Simple and secure</span><h2>How Sakkani works</h2></div></div><div className="steps-grid">{[[Search,'01','Search with confidence','Filter homes by city, budget and your university.'],[Eye,'02','Compare your options','Explore photos, amenities and exact campus distances.'],[Heart,'03','Make it yours','Save favorites and contact the owner directly.']].map(([Icon,n,title,text]) => <div className="step-card" key={n}><div className="step-icon"><Icon size={22}/></div><span className="step-number">{n}</span><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
    <section className="owner-banner"><div className="owner-banner-copy"><span className="section-kicker">For property owners</span><h2>Your property.<br/>More possibilities.</h2><p>Reach thousands of verified students and manage every listing from one simple dashboard.</p><Link className="button button-light" to="/owner-dashboard">Publish a property <ArrowRight size={17}/></Link></div><div className="owner-banner-art"><div className="mini-dashboard"><div className="mini-top"><span/><span/><span/></div><div className="mini-body"><div className="mini-sidebar"/><div className="mini-content"><strong>Property overview</strong><div className="mini-stats"><span/><span/><span/></div><div className="mini-chart"/></div></div></div></div></section>
  </>;
}

function ListingsPage() {
  const { properties } = useApp();
  const params = new URLSearchParams(window.location.search);
  const [query, setQuery] = useState(params.get('q') || '');
  const [institution, setInstitution] = useState(params.get('institution') || '');
  const [type, setType] = useState('');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [amenity, setAmenity] = useState('');
  const [sort, setSort] = useState('recommended');
  const [view, setView] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = properties.filter(p => p.status === 'Available');
    if (query) list = list.filter(p => `${p.city} ${p.neighborhood} ${p.title}`.toLowerCase().includes(query.toLowerCase()));
    if (institution) list = list.filter(p => p.institution === institution);
    if (type) list = list.filter(p => p.type === type);
    if (amenity) list = list.filter(p => p.amenities.includes(amenity));
    list = list.filter(p => p.price <= maxPrice);
    if (sort === 'low') list = [...list].sort((a,b) => a.price-b.price);
    if (sort === 'high') list = [...list].sort((a,b) => b.price-a.price);
    if (sort === 'distance') list = [...list].sort((a,b) => (a.distance||99)-(b.distance||99));
    return list;
  }, [properties, query, institution, type, amenity, maxPrice, sort]);
  const reset = () => { setQuery(''); setInstitution(''); setType(''); setAmenity(''); setMaxPrice(1000); };

  return <main className="page listings-page"><div className="page-top"><div><span className="section-kicker">Explore homes</span><h1>Find your place</h1></div><div className="search-inline"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="City, neighborhood or property"/></div></div>
    <div className="listing-layout"><aside className={`filters ${filtersOpen ? 'open' : ''}`}><div className="filter-title"><h3>Filters</h3><button onClick={reset}>Reset</button></div><div className="filter-group"><label>Institution</label><select value={institution} onChange={e=>setInstitution(e.target.value)}><option value="">All institutions</option>{institutions.map(i=><option key={i}>{i}</option>)}</select></div><div className="filter-group"><label>Housing type</label>{['Studio','Private room','Shared room','Apartment'].map(t=><label className="check-label" key={t}><input type="radio" name="type" checked={type===t} onChange={()=>setType(type===t?'':t)}/><span>{t}</span></label>)}</div><div className="filter-group"><div className="range-label"><label>Monthly budget</label><strong>{maxPrice.toLocaleString()} TND</strong></div><input className="range" type="range" min="250" max="1000" step="25" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))}/><div className="range-values"><span>250</span><span>1,000+</span></div></div><div className="filter-group"><label>Amenities</label><select value={amenity} onChange={e=>setAmenity(e.target.value)}><option value="">All amenities</option>{amenities.map(a=><option key={a}>{a}</option>)}</select></div></aside>
    <section className="results"><div className="results-toolbar"><button className="button filter-mobile" onClick={()=>setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={17}/> Filters</button><p><strong>{filtered.length}</strong> homes found</p><div className="toolbar-actions"><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort"><option value="recommended">Recommended</option><option value="low">Lowest price</option><option value="high">Highest price</option><option value="distance">Nearest campus</option></select><div className="view-toggle"><button className={view==='grid'?'active':''} onClick={()=>setView('grid')} aria-label="Grid view"><LayoutGrid size={17}/></button><button className={view==='list'?'active':''} onClick={()=>setView('list')} aria-label="List view"><List size={18}/></button></div></div></div>
      {filtered.length ? <div className={view==='grid'?'property-grid listing-grid':'property-list'}>{filtered.map(p=><PropertyCard property={p} key={p.id}/>)}</div> : <div className="empty-state"><div className="empty-icon"><Search size={24}/></div><h3>No homes match those filters</h3><p>Try widening your budget or removing an amenity.</p><button className="button button-primary" onClick={reset}>Clear filters</button></div>}
    </section></div>
  </main>;
}

function PropertyDetails() {
  const { id } = useParams(); const { properties, favorites, toggleFavorite, notify } = useApp();
  const property = properties.find(p=>p.id === Number(id));
  if (!property) return <Navigate to="/listings" />;
  const saved = favorites.includes(property.id);
  const similar = properties.filter(p=>p.id!==property.id && p.status==='Available').slice(0,3);
  return <main className="page detail-page"><Link className="back-link" to="/listings"><ArrowLeft size={16}/> Back to listings</Link><div className="gallery"><div className="gallery-main"><img src={property.images?.[0]||property.image} alt={property.title}/></div><div className="gallery-side">{(property.images?.slice(1,3)||[property.image,property.image]).map((img,i)=><img src={img} alt={`${property.title} view ${i+2}`} key={i}/>)}</div></div>
    <div className="detail-layout"><div className="detail-main"><div className="detail-title-row"><div><p className="property-location"><MapPin size={15}/>{property.address}</p><h1>{property.title}</h1></div><button className={`save-detail ${saved?'saved':''}`} onClick={()=>toggleFavorite(property.id)}><Heart size={18} fill={saved?'currentColor':'none'}/>{saved?'Saved':'Save'}</button></div>
      <div className="detail-highlights"><div><Building2 size={20}/><span>Property type<strong>{property.type}</strong></span></div><div><BedDouble size={20}/><span>Rooms<strong>{property.rooms}</strong></span></div><div><Bath size={20}/><span>Bathrooms<strong>{property.bathrooms}</strong></span></div><div><LocateFixed size={20}/><span>To campus<strong>{property.distance ? `${property.distance} km` : 'Nearby'}</strong></span></div></div>
      <section className="detail-section"><h2>About this home</h2><p>{property.description}</p></section><section className="detail-section"><h2>Facilities & amenities</h2><div className="amenities-grid">{property.amenities.map((a,i)=><div key={a}><span className="amenity-check"><Check size={14}/></span>{a}</div>)}</div></section><section className="detail-section"><h2>Nearby institution</h2><div className="institution-card"><div className="institution-icon"><GraduationCap size={22}/></div><div><strong>{property.institution}</strong><span>{property.distance ? `${property.distance} km from this property` : 'Distance not provided'}</span></div></div></section>
    </div><aside className="booking-card"><div className="price-row"><strong>{property.price.toLocaleString()} TND</strong><span>/ month</span></div><div className="availability"><span className={property.status==='Available'?'available-dot':'rented-dot'}/>{property.status}</div><div className="owner-card"><div className="owner-avatar">{property.ownerName?.charAt(0)||'S'}</div><div><span>Listed by</span><strong>{property.ownerName}</strong></div><ShieldCheck size={18}/></div><button className="button button-primary full" onClick={()=>notify(`Interest sent to ${property.ownerName}`)}>Show interest</button><button className="button button-outline full" onClick={()=>notify('Owner phone copied', 'success')}><Phone size={16}/> Call owner</button><p className="contact-note"><Clock3 size={14}/> Usually responds within 2 hours</p></aside></div>
    {similar.length>0&&<section className="detail-similar"><div className="section-heading"><div><span className="section-kicker">You may also like</span><h2>Similar properties</h2></div></div><div className="property-grid">{similar.map(p=><PropertyCard property={p} key={p.id}/>)}</div></section>}
  </main>;
}

function AuthPage({ register = false }) {
  const { setUser, notify } = useApp(); const navigate = useNavigate();
  const [role, setRole] = useState('student'); const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const submit = e => { e.preventDefault(); if(register && name.trim().length<2){notify('Please enter your full name','error');return;} if(!email.includes('@')||password.length<4){notify('Enter a valid email and 4+ character password','error');return;} setUser({name:name||email.split('@')[0],email,role}); notify(register?'Account created successfully':'Welcome back'); navigate(role==='owner'?'/owner-dashboard':'/student-dashboard'); };
  return <main className="auth-page"><div className="auth-visual"><Logo light/><div><span className="auth-quote">“</span><h2>Find more than a room.<br/>Find your place in the city.</h2><p>Join thousands of students finding comfortable, verified homes across Tunisia.</p></div><div className="auth-social"><div className="avatar-stack"><span>S</span><span>A</span><span>Y</span></div><span>Trusted by students nationwide</span></div></div><div className="auth-form-wrap"><div className="auth-form-box"><Link className="auth-home" to="/"><ArrowLeft size={16}/> Back home</Link><span className="section-kicker">{register?'Create your account':'Welcome back'}</span><h1>{register?'Join Sakkani':'Sign in to Sakkani'}</h1>{register&&<div className="role-picker"><button className={role==='student'?'active':''} onClick={()=>setRole('student')} type="button"><GraduationCap size={19}/><span><strong>Student</strong><small>Find accommodation</small></span></button><button className={role==='owner'?'active':''} onClick={()=>setRole('owner')} type="button"><Building2 size={19}/><span><strong>Property owner</strong><small>Publish listings</small></span></button></div>}<form onSubmit={submit}>{register&&<label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Sara Ben Ammar"/></label>}<label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<div className="password-input"><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 4 characters"/><Eye size={16}/></div></label>{!register&&<div className="form-options"><label><input type="checkbox"/> Remember me</label><a href="#forgot">Forgot password?</a></div>}<button className="button button-primary full auth-submit" type="submit">{register?'Create account':'Sign in'}<ArrowRight size={17}/></button></form><p className="auth-switch">{register?'Already have an account?':'New to Sakkani?'} <Link to={register?'/login':'/register'}>{register?'Sign in':'Create an account'}</Link></p><p className="demo-note">Frontend demo — data is stored only in this browser.</p></div></div></main>;
}

function DashboardLayout({ type, children }) {
  const { user, setUser, notify } = useApp(); const navigate = useNavigate();
  const logout = ()=>{setUser(null);notify('Signed out');navigate('/')};
  return <div className="dashboard"><aside className="dashboard-sidebar"><Logo/><nav>{type==='owner'?<><NavLink to="/owner-dashboard"><HomeIcon size={18}/>Overview</NavLink><NavLink to="/owner-dashboard/properties"><Building2 size={18}/>My properties</NavLink><NavLink to="/owner-dashboard/add"><Plus size={18}/>Add property</NavLink></>:<><NavLink to="/student-dashboard"><HomeIcon size={18}/>Overview</NavLink><NavLink to="/student-dashboard/favorites"><Heart size={18}/>Saved homes</NavLink><NavLink to="/student-dashboard/profile"><CircleUserRound size={18}/>Profile</NavLink></>}<a href="#settings"><Settings size={18}/>Settings</a></nav><button className="sidebar-logout" onClick={logout}><LogOut size={18}/>Sign out</button></aside><main className="dashboard-main"><header className="dashboard-header"><div><p>Welcome back</p><h1>{user?.name|| (type==='owner'?'Property owner':'Student')}</h1></div><button className="profile-button"><span className="avatar">{user?.name?.charAt(0)||'U'}</span></button></header>{children}</main></div>;
}

function StudentDashboard() {
  const { user, properties, favorites, setUser, notify } = useApp();
  const [name,setName]=useState(user?.name||'');
  const favoriteProperties = properties.filter(p=>favorites.includes(p.id));
  const saved = () => {setUser({...user,name});notify('Profile updated')};
  return <DashboardLayout type="student"><section className="dashboard-content"><div className="dashboard-section-title"><div><span className="section-kicker">Your account</span><h2>Saved homes</h2></div><Link className="button button-outline" to="/listings">Browse more</Link></div>{favoriteProperties.length?<div className="property-grid dashboard-properties">{favoriteProperties.map(p=><PropertyCard property={p} key={p.id}/>)}</div>:<div className="empty-state dashboard-empty"><div className="empty-icon"><Heart size={24}/></div><h3>Your saved homes will appear here</h3><p>Tap the heart on any property to keep it for later.</p><Link className="button button-primary" to="/listings">Explore homes</Link></div>}<div className="profile-panel"><div><span className="section-kicker">Personal details</span><h2>Profile information</h2></div><div className="profile-fields"><label>Full name<input value={name} onChange={e=>setName(e.target.value)}/></label><label>Email<input value={user?.email||''} readOnly/></label><button className="button button-primary" onClick={saved}>Save changes</button></div></div></section></DashboardLayout>;
}

function OwnerDashboard() {
  const { properties, setProperties, notify } = useApp(); const navigate=useNavigate();
  const ownerProperties=properties;
  const available=ownerProperties.filter(p=>p.status==='Available').length;
  const rented=ownerProperties.filter(p=>p.status==='Rented').length;
  const remove = p => { if(window.confirm(`Delete “${p.title}”?`)){setProperties(old=>old.filter(x=>x.id!==p.id));notify('Property deleted','error');} };
  const toggleStatus = p => {setProperties(old=>old.map(x=>x.id===p.id?{...x,status:x.status==='Available'?'Rented':'Available'}:x));notify('Listing status updated')};
  return <DashboardLayout type="owner"><section className="dashboard-content"><div className="dashboard-section-title"><div><span className="section-kicker">Overview</span><h2>Your properties</h2></div><Link className="button button-primary" to="/owner-dashboard/add"><Plus size={17}/>Add property</Link></div><div className="stat-grid"><div className="stat-card"><span className="stat-icon"><Building2 size={20}/></span><div><p>Total listings</p><strong>{ownerProperties.length}</strong></div></div><div className="stat-card"><span className="stat-icon green"><Check size={20}/></span><div><p>Available</p><strong>{available}</strong></div></div><div className="stat-card"><span className="stat-icon orange"><Clock3 size={20}/></span><div><p>Rented</p><strong>{rented}</strong></div></div></div><div className="property-table-wrap"><table><thead><tr><th>Property</th><th>Location</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>{ownerProperties.map(p=><tr key={p.id}><td><div className="table-property"><img src={p.image} alt=""/><div><strong>{p.title}</strong><span>{p.type} · {p.rooms} rooms</span></div></div></td><td>{p.city}</td><td><strong>{p.price.toLocaleString()} TND</strong></td><td><button className={`status-toggle ${p.status==='Rented'?'rented':''}`} onClick={()=>toggleStatus(p)}>{p.status}</button></td><td><div className="row-actions"><button onClick={()=>navigate(`/owner-dashboard/edit/${p.id}`)} aria-label="Edit"><Pencil size={16}/></button><button className="delete" onClick={()=>remove(p)} aria-label="Delete"><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div></section></DashboardLayout>;
}

function PropertyForm({ edit=false }) {
  const { id }=useParams(); const {properties,setProperties,notify}=useApp(); const navigate=useNavigate();
  const existing=edit?properties.find(p=>p.id===Number(id)):null;
  const [form,setForm] = useState(existing || {
    title: '',
    description: '',
    price: '',
    city: '',
    neighborhood: '',
    address: '',
    institution: '',
    type: 'Apartment',
    rooms: 1,
    bathrooms: 1,
    amenities: [],
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=1200&q=85'
  });
  const [errors,setErrors] = useState([]);
  const update = (key,value) => setForm(old => ({...old,[key]:value}));
  const toggleAmenity = a => setForm(old => ({...old,amenities:old.amenities.includes(a)?old.amenities.filter(x=>x!==a):[...old.amenities,a]}));
  const submit = e => {
    e.preventDefault();
    const errs = [];
    if(!form.title||form.title.length<4)errs.push('Title must be at least 4 characters');
    if(!form.description||form.description.length<20)errs.push('Description must be at least 20 characters');
    if(!form.price||Number(form.price)<=0)errs.push('Enter a valid monthly price');
    if(!form.city||!form.address)errs.push('City and address are required');
    setErrors(errs);
    if(errs.length)return;
    const saved = {...form,id:edit?existing.id:Date.now(),price:Number(form.price),distance:1.5,ownerId:'owner-demo',ownerName:'Sara Ben Ammar',ownerPhone:'+216 22 55 12 34',images:[form.image,form.image,form.image]};
    setProperties(old => edit ? old.map(p => p.id===existing.id?saved:p) : [saved,...old]);
    notify(edit?'Property updated successfully':'Property published successfully');
    navigate('/owner-dashboard');
  };
  return <DashboardLayout type="owner"><section className="dashboard-content"><div className="dashboard-section-title"><div><span className="section-kicker">Listing details</span><h2>{edit?'Edit property':'Add a new property'}</h2></div><button className="button button-outline" onClick={()=>navigate('/owner-dashboard')}><ArrowLeft size={16}/>Back</button></div>{errors.length>0&&<div className="form-errors">{errors.map(e=><p key={e}><X size={14}/>{e}</p>)}</div>}<form className="property-form" onSubmit={submit}><div className="form-section"><h3>Basic information</h3><div className="form-grid"><label className="span-2">Property title<input value={form.title} onChange={e=>update('title',e.target.value)} placeholder="Modern studio near campus"/></label><label>Description<textarea value={form.description} onChange={e=>update('description',e.target.value)} placeholder="Describe the home, atmosphere and nearby conveniences..."/></label><label>Monthly price (TND)<input type="number" value={form.price} onChange={e=>update('price',e.target.value)} placeholder="650"/></label><label>Housing type<select value={form.type} onChange={e=>update('type',e.target.value)}><option>Apartment</option><option>Studio</option><option>Private room</option><option>Shared room</option></select></label><label>Rooms<input type="number" min="1" value={form.rooms} onChange={e=>update('rooms',Number(e.target.value))}/></label><label>Bathrooms<input type="number" min="1" value={form.bathrooms} onChange={e=>update('bathrooms',Number(e.target.value))}/></label></div></div><div className="form-section"><h3>Location</h3><div className="form-grid"><label>City<input value={form.city} onChange={e=>update('city',e.target.value)} placeholder="Tunis"/></label><label>Neighborhood<input value={form.neighborhood} onChange={e=>update('neighborhood',e.target.value)} placeholder="El Menzah"/></label><label className="span-2">Address<input value={form.address} onChange={e=>update('address',e.target.value)} placeholder="Street and area details"/></label><label className="span-2">Nearby institution<select value={form.institution} onChange={e=>update('institution',e.target.value)}><option value="">Select institution</option>{institutions.map(i=><option key={i}>{i}</option>)}</select></label></div></div><div className="form-section"><h3>Amenities</h3><div className="amenity-picker">{amenities.map(a=><button type="button" className={form.amenities.includes(a)?'active':''} onClick={()=>toggleAmenity(a)} key={a}>{form.amenities.includes(a)&&<Check size={14}/>} {a}</button>)}</div></div><div className="form-section"><h3>Photos & status</h3><div className="form-grid"><label className="span-2">Photo URL<input value={form.image} onChange={e=>update('image',e.target.value)} placeholder="https://..."/></label><label>Status<select value={form.status} onChange={e=>update('status',e.target.value)}><option>Available</option><option>Rented</option></select></label></div>{form.image&&<div className="photo-preview"><img src={form.image} alt="Property preview"/></div>}</div><div className="form-actions"><button type="button" className="button button-outline" onClick={()=>navigate('/owner-dashboard')}>Cancel</button><button type="submit" className="button button-primary">{edit?'Save changes':'Publish property'}<ArrowRight size={17}/></button></div></form></section></DashboardLayout>;
}

function Toast() { const {toast}=useApp(); if(!toast)return null; return <div className={`toast ${toast.type}`}><span>{toast.type==='error'?<X size={16}/>:<Check size={16}/>}</span>{toast.message}</div>; }

function PlaceholderPage({ title }) { return <main className="page simple-page"><h1>{title}</h1><p>This section is ready for your next step.</p></main>; }

function App() {
  return <AppProvider><BrowserRouter><div className="app-shell"><Navbar/><Routes><Route path="/" element={<HomePage/>}/><Route path="/listings" element={<ListingsPage/>}/><Route path="/property/:id" element={<PropertyDetails/>}/><Route path="/login" element={<AuthPage/>}/><Route path="/register" element={<AuthPage register/>}/><Route path="/student-dashboard" element={<StudentDashboard/>}/><Route path="/student-dashboard/favorites" element={<StudentDashboard/>}/><Route path="/student-dashboard/profile" element={<StudentDashboard/>}/><Route path="/owner-dashboard" element={<OwnerDashboard/>}/><Route path="/owner-dashboard/properties" element={<OwnerDashboard/>}/><Route path="/owner-dashboard/add" element={<PropertyForm/>}/><Route path="/owner-dashboard/edit/:id" element={<PropertyForm edit/>}/><Route path="/about" element={<PlaceholderPage title="How Sakkani works"/>}/><Route path="/owners" element={<PlaceholderPage title="Partner with Sakkani"/>}/><Route path="*" element={<Navigate to="/"/>}/></Routes><Footer/><Toast/></div></BrowserRouter></AppProvider>;
}

export default App;
