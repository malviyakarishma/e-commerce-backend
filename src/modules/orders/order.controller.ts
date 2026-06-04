import { Request, Response, NextFunction } from 'express';
import Stripe from 'stripe';
import { Order } from './order.model';
import { Cart } from '../cart/cart.model';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock', {
  apiVersion: '2023-10-16' as any,
});

export class OrderController {
  static async createCheckoutSession(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req as any).user._id;
      const cart = await Cart.findOne({ userId });
      
      if (!cart || cart.items.length === 0) {
        return res.status(400).json({ success: false, message: 'Cart is empty' });
      }

      // Calculate total
      let totalAmount = 0;
      const lineItems = cart.items.map(item => {
        const unitPrice = item.price;
        const lineTotal = unitPrice * item.quantity;
        totalAmount += lineTotal;
        
        return {
          price_data: {
            currency: 'usd',
            product_data: {
              name: item.name,
              images: item.image ? [item.image] : [],
            },
            unit_amount: Math.round(unitPrice * 100), // Stripe takes cents
          },
          quantity: item.quantity,
        };
      });

      // Create Order in DB
      const orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      
      const newOrder = new Order({
        orderNumber,
        userId,
        subtotal: totalAmount,
        totalAmount: totalAmount,
        currency: 'USD',
        paymentStatus: 'PENDING',
        orderStatus: 'UNFULFILLED',
        items: cart.items.map(item => ({
          productId: null,
          productName: item.name,
          unitPrice: item.price,
          quantity: item.quantity,
          lineTotal: item.price * item.quantity
        })),
        shippingAddress: {
          fullName: 'Pending',
          country: 'Pending',
          state: 'Pending',
          city: 'Pending',
          addressLine1: 'Pending',
          postalCode: 'Pending'
        },
        payment: {
          amount: totalAmount,
          currency: 'USD',
          status: 'PENDING'
        }
      });

      await newOrder.save();

      // Create Stripe Session
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: lineItems,
        mode: 'payment',
        success_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/checkout/cancel`,
        shipping_address_collection: {
          allowed_countries: ['US', 'CA', 'GB'],
        },
        metadata: {
          orderId: newOrder._id.toString(),
          userId: userId.toString()
        }
      });

      res.status(200).json({ success: true, url: session.url });
    } catch (error) {
      console.error("Stripe Error:", error);
      next(error);
    }
  }

  static async stripeWebhook(req: Request, res: Response, next: NextFunction) {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body, // This MUST be raw body!
        sig as string,
        process.env.STRIPE_WEBHOOK_SECRET || 'whsec_mock'
      );
    } catch (err: any) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any;
      
      const orderId = session.metadata?.orderId;
      if (orderId) {
        const order = await Order.findById(orderId);
        if (order) {
          order.paymentStatus = 'PAID';
          order.payment.status = 'SUCCEEDED';
          order.payment.stripePaymentIntent = session.payment_intent;
          
          if (session.shipping_details?.address) {
            const addr = session.shipping_details.address;
            order.shippingAddress = {
              fullName: session.shipping_details.name || 'Unknown',
              country: addr.country || 'US',
              state: addr.state || '',
              city: addr.city || '',
              addressLine1: addr.line1 || '',
              addressLine2: addr.line2 || '',
              postalCode: addr.postal_code || ''
            };
          }
          
          await order.save();
          
          // Clear the user's cart
          if (session.metadata?.userId) {
            await Cart.findOneAndDelete({ userId: session.metadata.userId });
          }
        }
      }
    }

    res.json({ received: true });
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await Order.find();
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await Order.findById(req.params.id);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
