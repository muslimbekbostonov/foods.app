import { useState } from "react";
import Sidebar from './Sidebar';
import SidePanel from './SidePanel';
import ProfilePanel from './ProfilePanel';
import Orders from './orders';
import Information from './Information';
import TestOrders from './testOrder';

function Layout({ children }) {
  // Panellar uchun state
  const [profileOpen, setProfileOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [TestOpen, setTestOpen] = useState(false);


  // Savat uchun state
  const [cartItems, setCartItems] = useState([]);

  // Savatga qo'shish
  const addToCart = (dish) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === dish.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === dish.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      } else {
        return [...prevItems, {
          id: dish.id,
          name: dish.name,
          price: dish.price,
          qty: 1,
          image: dish.image,
          note: ''
        }];
      }
    });

  };

  // Miqdorni yangilash
  const updateQty = (id, newQty) => {
    if (newQty < 1) return;
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, qty: newQty } : item
      )
    );
  };

  // O'chirish
  const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  // Izohni yangilash
  const updateNote = (id, note) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, note } : item
      )
    );
  };

  // Barcha panellarni yopish
  const closeAllPanels = () => {
    setProfileOpen(false);
    setOrdersOpen(false);
    setInfoOpen(false);
    setTestOpen(false);
  };

  return (
    <div className="flex h-screen">
      
      <Sidebar 
        onTestClick={()=>{
          closeAllPanels();
          setTestOpen(true);
        }}
        onProfileClick={() => {
          closeAllPanels();
          setProfileOpen(true);
        }}
        onOrdersClick={() => {
          closeAllPanels();
          setOrdersOpen(true);
        }}
        onInfoClick={() => {
          closeAllPanels();
          setInfoOpen(true);
        }}
        cartItemsCount={cartItems.length}
      />
      
      <main className="flex-1 overflow-y-auto pb-20 lg:pb-0 bg-[#252836]">
        {children && typeof children === 'function' 
          ? children({ onAddToCart: addToCart })
          : children
        }
      </main>

      {/* PROFILE PANEL */}
      <SidePanel 
        isOpen={profileOpen} 
        onClose={() => setProfileOpen(false)}
      >
        <ProfilePanel onClose={() => setProfileOpen(false)} />
      </SidePanel>

      {/* ORDERS PANEL */}
      <SidePanel 
        isOpen={ordersOpen} 
        onClose={() => setOrdersOpen(false)}
      >
        <Orders 
          orderItems={cartItems}
          onUpdateQty={updateQty}
          onRemoveItem={removeItem}
          onUpdateNote={updateNote}
          onClose={() => setOrdersOpen(false)}
        />
      </SidePanel>

      {/* INFORMATION PANEL */}
      <SidePanel 
        isOpen={infoOpen} 
        onClose={() => setInfoOpen(false)}
      >
        <Information onClose={() => setInfoOpen(false)} />
      </SidePanel>

      {/* test */}
      <SidePanel 
        isOpen={TestOpen} 
        onClose={() => setTestOpen(false)}
      >
        <TestOrders onClose={() => setTestOpen(false)} />
      </SidePanel>

    </div>
  )
}

export default Layout;