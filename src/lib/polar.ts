import { Polar } from '@polar-sh/sdk'

export const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN,
  server: 'production'
})

export const POLAR_PRODUCTS = {
  STARTER: {
    name: 'Starter',
    productId: process.env.POLAR_STARTER_PRODUCT_ID,
    credits: 500,
    price: 49
  },
  GROWTH: {
    name: 'Growth', 
    productId: process.env.POLAR_GROWTH_PRODUCT_ID,
    credits: 1500,
    price: 99
  },
  SCALE: {
    name: 'Scale',
    productId: process.env.POLAR_SCALE_PRODUCT_ID, 
    credits: 5000,
    price: 199
  }
}

export async function createCheckoutSession(productId: string, userId: string, userEmail: string) {
  try {
    const checkout = await polar.checkouts.create({
      products: [productId],
      customerEmail: userEmail,
      metadata: {
        userId,
        type: 'subscription'
      },
      successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/app?success=true`,
      returnUrl: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?canceled=true`,
      allowDiscountCodes: true,
      requireBillingAddress: false
    })
    
    return checkout
  } catch (error) {
    console.error('Polar checkout error:', error)
    throw error
  }
}

export async function createCreditPurchaseCheckout(userId: string, userEmail: string, packageId: string) {
  const creditPackages: Record<string, { productId: string; credits: number }> = {
    'starter': { productId: process.env.POLAR_CREDIT_STARTER_PRODUCT_ID!, credits: 500 },
    'pro': { productId: process.env.POLAR_CREDIT_PRO_PRODUCT_ID!, credits: 1500 },
    'power': { productId: process.env.POLAR_CREDIT_POWER_PRODUCT_ID!, credits: 5000 },
    'mega': { productId: process.env.POLAR_CREDIT_MEGA_PRODUCT_ID!, credits: 15000 }
  }
  
  const pkg = creditPackages[packageId]
  if (!pkg) throw new Error('Invalid credit package')
  
  const checkout = await polar.checkouts.create({
    products: [pkg.productId],
    customerEmail: userEmail,
    metadata: {
      userId,
      type: 'credits',
      credits: pkg.credits.toString()
    },
    successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/app?credits=success`,
    returnUrl: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?canceled=true`,
    allowDiscountCodes: false,
    requireBillingAddress: false
  })
  
  return checkout
}
