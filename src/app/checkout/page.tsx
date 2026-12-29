'use client';
import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import axios from 'axios';

export default function CheckoutPage() {
  const { cart, totalItems } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  
  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handlePayment = async () => {
    setLoading(true);
    setFailed(false);
    try {
      const response = await axios.post('/api/checkout', {
        items: cart.map((item) => ({
          id: item.id,
          quantity: item.quantity,
        })),
      });
      
      if (!response.data.url) throw new Error('Sin dirección de pago');
      window.location.href = response.data.url;
    } catch (error) {
      console.error('Error en el pago:', error);
      setFailed(true);
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Finalizar compra</h1>
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between items-center mb-4 last:mb-0">
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-gray-600">Cantidad: {item.quantity}</p>
            </div>
            <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <p className="text-gray-600">Productos:</p>
          <p className="font-medium">{totalItems()}</p>
        </div>
        <div className="flex justify-between items-center mb-6">
          <p className="text-lg font-medium">Total:</p>
          <p className="text-xl font-bold">${totalPrice.toFixed(2)}</p>
        </div>
        <button
          onClick={handlePayment}
          disabled={loading || cart.length === 0}
          className="w-full bg-impacto-purple text-white py-3 rounded-lg hover:bg-opacity-90 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Abriendo Mercado Pago...' : 'Proceder al pago'}
        </button>
        {failed && (
          <p role="alert" className="mt-4 text-red-600">
            No pudimos abrir Mercado Pago. No se hizo ningún cobro. Probá de nuevo más tarde.
          </p>
        )}
      </div>
    </div>
  );
}
