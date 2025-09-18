import React, { useState } from 'react';
import { Check, X, Star, Zap, Crown, Sparkles, CreditCard, Wallet, Bitcoin } from 'lucide-react';
import { PaymentButtons } from './Payment/PaymentButton';

const Premium = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      monthlyPrice: 9.99,
      yearlyPrice: 99.99,
      features: [
        '10 video generacija mesečno',
        'HD kvalitet (720p)',
        'Osnovni AI stilovi',
        'Email podrška'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      monthlyPrice: 29.99,
      yearlyPrice: 299.99,
      popular: true,
      features: [
        '100 video generacija mesečno',
        '4K kvalitet',
        'Svi AI stilovi',
        'Prioritetna podrška',
        'Custom brendiranje'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthlyPrice: 99.99,
      yearlyPrice: 999.99,
      features: [
        'Neograničene generacije',
        '8K kvalitet',
        'Custom AI modeli',
        '24/7 podrška',
        'API pristup'
      ]
    }
  ];

  const handlePayment = async (planId, method) => {
    setIsProcessing(true);
    setSelectedPlan(planId);
    
    // Simulacija plaćanja
    setTimeout(() => {
      alert(`Plaćanje preko ${method} za ${planId} plan je uspešno!`);
      setIsProcessing(false);
      setSelectedPlan(null);
    }, 2000);
  };

  const getCurrentPrice = (plan) => {
    return billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #1a202c 0%, #c3cfe2 100%)',
      padding: '20px',
      color: '#1a202c'
    }}>
      {/* Header */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <h1 style={{ 
          fontSize: '3rem', 
          fontWeight: 'bold', 
          color: '#1a202c',
          marginBottom: '1rem'
        }}>
          Izaberite svoj plan
        </h1>
        <p style={{ 
          fontSize: '1.2rem', 
          color: '#1a202c',
          marginBottom: '2rem'
        }}>
          Kreirajte neverovatne AI videe sa našim naprednim alatima
        </p>

        {/* Billing Toggle */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: '1rem',
          marginBottom: '3rem'
        }}>
          <span style={{ 
            fontWeight: billingCycle === 'monthly' ? 'bold' : 'normal',
            color: billingCycle === 'monthly' ? '#1a202c' : '#718096'
          }}>
            Mesečno
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            style={{
              width: '50px',
              height: '25px',
              backgroundColor: '#3182ce',
              border: 'none',
              borderRadius: '25px',
              position: 'relative',
              cursor: 'pointer',
            }}
          >
            <div style={{
              width: '20px',
              height: '20px',
              backgroundColor: 'white',
              borderRadius: '50%',
              position: 'absolute',
              top: '2.5px',
              left: billingCycle === 'yearly' ? '27.5px' : '2.5px',
              transition: 'left 0.3s ease'
            }} />
          </button>
          <span style={{ 
            fontWeight: billingCycle === 'yearly' ? 'bold' : 'normal',
            color: billingCycle === 'yearly' ? '#1a202c' : '#718096'
          }}>
            Godišnje
          </span>
          {billingCycle === 'yearly' && (
            <span style={{
              backgroundColor: '#c6f6d5',
              color: '#22543d',
              padding: '4px 8px',
              borderRadius: '12px',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              
            }}>
              Uštedite do 20%
            </span>
          )}
        </div>

        {/* Pricing Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                border: plan.popular ? '3px solid #3182ce' : '1px solid #black',
                transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
                position: 'relative'
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-15px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#3182ce',
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Star size={16} />
                  Najpopularniji
                </div>
              )}

              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h3 style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: 'bold',
                  marginBottom: '1rem',
                  color: '#1a202c'
                }}>
                  {plan.name}
                </h3>
                
                <div style={{ marginBottom: '1.5rem',color: '#1a202c' }}>
                  <span style={{ fontSize: '3rem', fontWeight: 'bold',color: '#1a202c' }}>
                    ${getCurrentPrice(plan).toFixed(2)}
                  </span>
                  <span style={{ color: '#718096' }}>
                    /{billingCycle === 'monthly' ? 'mesec' : 'godina'}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div style={{ marginBottom: '2rem' }}>
                {plan.features.map((feature, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem',
                    marginBottom: '0.5rem'
                  }}>
                    <Check size={18} style={{ color: '#38a169' }} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Payment Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {/* Stripe */}
                <button
                  onClick={() => handlePayment(plan.id, 'Stripe')}
                  disabled={isProcessing && selectedPlan === plan.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '12px',
                    backgroundColor: isProcessing && selectedPlan === plan.id ? '#00000' : '#3182ce',
                    color: isProcessing && selectedPlan === plan.id ? '#4a5568' : 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: isProcessing && selectedPlan === plan.id ? 'not-allowed' : 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    if (!(isProcessing && selectedPlan === plan.id)) {
                      (e.target as HTMLButtonElement).style.backgroundColor = '#2c5aa0';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!(isProcessing && selectedPlan === plan.id)) {
                      (e.target as HTMLButtonElement).style.backgroundColor = '#3182ce';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CreditCard size={20} />
                    <span>Kartica (Stripe)</span>
                  </div>
                  <span>${getCurrentPrice(plan).toFixed(2)}</span>
                </button>

                {/* PayPal */}
                <button
                  onClick={() => handlePayment(plan.id, 'PayPal')}
                  disabled={isProcessing && selectedPlan === plan.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '12px',
                    backgroundColor: isProcessing && selectedPlan === plan.id ? '#1a202c' : '#ffc439',
                    color: isProcessing && selectedPlan === plan.id ? '#4a5568' : '#1a202c',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: isProcessing && selectedPlan === plan.id ? 'not-allowed' : 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    if (!(isProcessing && selectedPlan === plan.id)) {
                      (e.target as HTMLButtonElement).style.backgroundColor = '#e6b000';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!(isProcessing && selectedPlan === plan.id)) {
                      (e.target as HTMLButtonElement).style.backgroundColor = '#ffc439';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Wallet size={20} />
                    <span >PayPal</span>
                  </div>
                  <span>${getCurrentPrice(plan).toFixed(2)}</span>
                </button>

                {/* Crypto */}
                <button
                  onClick={() => handlePayment(plan.id, 'Crypto')}
                  disabled={isProcessing && selectedPlan === plan.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '12px',
                    backgroundColor: isProcessing && selectedPlan === plan.id ? '#1a202c' : '#f7931a',
                    color: isProcessing && selectedPlan === plan.id ? '#4a5568' : 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: isProcessing && selectedPlan === plan.id ? 'not-allowed' : 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    transition: 'all 0.3s ease'
                    
                  }}
                  onMouseOver={(e) => {
                    if (!(isProcessing && selectedPlan === plan.id)) {
                      (e.target as HTMLButtonElement).style.backgroundColor = '#d4741a';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!(isProcessing && selectedPlan === plan.id)) {
                      (e.target as HTMLButtonElement).style.backgroundColor = '#f7931a';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Bitcoin size={20} />
                    <span>Kripto</span>
                  </div>
                  <span>USDT {getCurrentPrice(plan).toFixed(2)}</span>
                </button>
              </div>

              {isProcessing && selectedPlan === plan.id && (
                <div style={{ 
                  textAlign: 'center', 
                  marginTop: '1rem', 
                  color: '#4a5568' 
                }}>
                  Obrađujem plaćanje...
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Simple FAQ */}
        <div style={{ 
          maxWidth: '800px', 
          margin: '0 auto',
          textAlign: 'left'
        }}>
          <h2 style={{ 
            fontSize: '2rem', 
            fontWeight: 'bold', 
            textAlign: 'center',
            marginBottom: '2rem'
          }}>
            Često postavljena pitanja
          </h2>
          
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '1.5rem',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
            }}>
              <h3 style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#1a202c' }}>
                Da li mogu da promenim plan u bilo kom trenutku?
              </h3>
              <p style={{ color: '#4a5568' }}>
                Da, možete nadograditi ili smanjiti vaš plan u bilo kom trenutku.
              </p>
            </div>

            <div style={{
              backgroundColor: 'white',
              padding: '1.5rem',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
            }}>
              <h3 style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#1a202c' }}>
                Da li su podržane sve kriptovalute?
              </h3>
              <p style={{ color: '#4a5568' }}>
                Podržavamo Bitcoin, Ethereum, USDT, USDC.
              </p>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div style={{ 
          textAlign: 'center', 
          marginTop: '3rem',
          color: '#1a202c'
        }}>
          <p style={{ marginBottom: '1rem' }}>
            Više od 10,000+ zadovoljnih korisnika
          </p>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            gap: '2rem'
          }}>
            <span>🔒 SSL Sigurnost</span>
            <span>💳 PCI Compliance</span>
            <span>🛡️ SOC 2 Type II</span>
            <span>🌟 4.9/5 Ocena</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;