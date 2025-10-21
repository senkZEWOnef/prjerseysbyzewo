import { Injectable } from '@angular/core';
import { loadStripe, Stripe, StripeElements, StripeCardElement } from '@stripe/stripe-js';

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  clientSecret: string;
}

export interface ATHMovilPayment {
  phoneNumber: string;
  amount: number;
  description: string;
}

export interface PaymentResult {
  success: boolean;
  paymentMethod: 'stripe' | 'ath-movil' | 'session';
  transactionId?: string;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private stripe: Stripe | null = null;
  private elements: StripeElements | null = null;
  private cardElement: StripeCardElement | null = null;

  // Demo Stripe publishable key - replace with your actual key
  private readonly stripePublishableKey = 'pk_test_TYooMQauvdEDq54NiTphI7jx'; // Demo key

  constructor() {
    this.initializeStripe();
  }

  private async initializeStripe(): Promise<void> {
    try {
      this.stripe = await loadStripe(this.stripePublishableKey);
      if (this.stripe) {
        this.elements = this.stripe.elements();
      }
    } catch (error) {
      console.error('Failed to initialize Stripe:', error);
    }
  }

  // Stripe Payment Methods
  async createPaymentIntent(amount: number, currency: string = 'usd'): Promise<PaymentIntent> {
    // In a real app, this would be an API call to your backend
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockPaymentIntent: PaymentIntent = {
          id: 'pi_' + Date.now(),
          amount: amount * 100, // Stripe uses cents
          currency: currency,
          status: 'requires_payment_method',
          clientSecret: 'pi_' + Date.now() + '_secret_mock'
        };
        resolve(mockPaymentIntent);
      }, 1000);
    });
  }

  createCardElement(containerId: string): StripeCardElement | null {
    if (!this.elements) {
      console.error('Stripe elements not initialized');
      return null;
    }

    try {
      this.cardElement = this.elements.create('card', {
        style: {
          base: {
            fontSize: '16px',
            color: '#ffffff',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            '::placeholder': {
              color: 'rgba(255, 255, 255, 0.6)',
            },
          },
          invalid: {
            color: '#fa755a',
            iconColor: '#fa755a'
          }
        }
      });

      const container = document.getElementById(containerId);
      if (container && this.cardElement) {
        this.cardElement.mount(`#${containerId}`);
      }

      return this.cardElement;
    } catch (error) {
      console.error('Failed to create card element:', error);
      return null;
    }
  }

  async processStripePayment(paymentIntentSecret: string): Promise<PaymentResult> {
    if (!this.stripe || !this.cardElement) {
      return {
        success: false,
        paymentMethod: 'stripe',
        error: 'Stripe no está inicializado correctamente'
      };
    }

    try {
      const { error, paymentIntent } = await this.stripe.confirmCardPayment(paymentIntentSecret, {
        payment_method: {
          card: this.cardElement,
        }
      });

      if (error) {
        return {
          success: false,
          paymentMethod: 'stripe',
          error: error.message
        };
      }

      return {
        success: true,
        paymentMethod: 'stripe',
        transactionId: paymentIntent?.id
      };
    } catch (error) {
      return {
        success: false,
        paymentMethod: 'stripe',
        error: 'Error procesando el pago con Stripe'
      };
    }
  }

  // ATH Móvil Payment Methods
  async processATHMovilPayment(payment: ATHMovilPayment): Promise<PaymentResult> {
    // Mock ATH Móvil payment process
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate payment validation
        const isValidPhone = /^(787|939)\d{7}$/.test(payment.phoneNumber);
        
        if (!isValidPhone) {
          resolve({
            success: false,
            paymentMethod: 'ath-movil',
            error: 'Número de teléfono inválido. Use formato: (787) 123-4567'
          });
          return;
        }

        if (payment.amount <= 0) {
          resolve({
            success: false,
            paymentMethod: 'ath-movil',
            error: 'Monto inválido'
          });
          return;
        }

        // Mock successful payment
        resolve({
          success: true,
          paymentMethod: 'ath-movil',
          transactionId: 'ath_' + Date.now()
        });
      }, 2000); // Simulate network delay
    });
  }

  // Session/Guest checkout (no payment method required)
  async processSessionCheckout(orderData: any): Promise<PaymentResult> {
    // Mock session checkout for guest users
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          paymentMethod: 'session',
          transactionId: 'session_' + Date.now()
        });
      }, 1000);
    });
  }

  // Utility methods
  formatPrice(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  validateCardNumber(cardNumber: string): boolean {
    // Simple Luhn algorithm implementation
    const digits = cardNumber.replace(/\D/g, '');
    let sum = 0;
    let isEven = false;

    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = parseInt(digits[i]);

      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }

      sum += digit;
      isEven = !isEven;
    }

    return sum % 10 === 0;
  }

  // Cleanup method
  destroyCardElement(): void {
    if (this.cardElement) {
      this.cardElement.destroy();
      this.cardElement = null;
    }
  }

  // Mock methods for demo purposes
  async mockSuccessfulPayment(): Promise<PaymentResult> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          paymentMethod: 'stripe',
          transactionId: 'demo_' + Date.now()
        });
      }, 2000);
    });
  }

  async mockFailedPayment(): Promise<PaymentResult> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: false,
          paymentMethod: 'stripe',
          error: 'Tarjeta declinada - Fondos insuficientes'
        });
      }, 2000);
    });
  }
}