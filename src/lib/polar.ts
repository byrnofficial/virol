import { Polar } from '@polar-sh/sdk'

export const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN,
  server: 'production'
})

// Subscription Plans
export const POLAR_SUBSCRIPTION_PRODUCTS = {
  STARTER: {
    name: 'Starter',
    productId: process.env.POLAR_STARTER_PRODUCT_ID || '274776b7-3d3c-4cb1-81ba-a933255e744c',
    credits: 500,
    price: 29
  },
  PROFESSIONAL: {
    name: 'Professional', 
    productId: process.env.POLAR_PROFESSIONAL_PRODUCT_ID || '8efd36ca-98ea-48b4-9d11-068abf11d3ef',
    credits: 2000,
    price: 79
  },
  AGENCY: {
    name: 'Agency',
    productId: process.env.POLAR_AGENCY_PRODUCT_ID || 'ebe437e9-a58d-409a-848a-97ccbb091745', 
    credits: 10000,
    price: 199
  }
}

// Credit Packages (One-time purchases)
export const POLAR_CREDIT_PRODUCTS = {
  CREDITS_100: {
    name: '100 Credits',
    productId: process.env.POLAR_CREDITS_100_PRODUCT_ID || '6c5d469f-c435-4c4f-bc44-5ac83f477963',
    credits: 100,
    price: 9
  },
  CREDITS_300: {
    name: '300 Credits',
    productId: process.env.POLAR_CREDITS_300_PRODUCT_ID || '10724eff-06df-4185-902b-d40dc0e4100f',
    credits: 300,
    price: 25
  },
  CREDITS_1000: {
    name: '1000 Credits',
    productId: process.env.POLAR_CREDITS_1000_PRODUCT_ID || 'd405477d-9c2e-4213-8193-76f79faa4507',
    credits: 1000,
    price: 75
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
    '100': { 
      productId: POLAR_CREDIT_PRODUCTS.CREDITS_100.productId, 
      credits: 100 
    },
    '300': { 
      productId: POLAR_CREDIT_PRODUCTS.CREDITS_300.productId, 
      credits: 300 
    },
    '1000': { 
      productId: POLAR_CREDIT_PRODUCTS.CREDITS_1000.productId, 
      credits: 1000 
    },
    // Legacy mappings
    'starter': { 
      productId: POLAR_CREDIT_PRODUCTS.CREDITS_100.productId, 
      credits: 100 
    },
    'pro': { 
      productId: POLAR_CREDIT_PRODUCTS.CREDITS_300.productId, 
      credits: 300 
    },
    'power': { 
      productId: POLAR_CREDIT_PRODUCTS.CREDITS_1000.productId, 
      credits: 1000 
    }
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

// Get product by ID
export function getProductById(productId: string) {
  const allProducts = [
    ...Object.values(POLAR_SUBSCRIPTION_PRODUCTS),
    ...Object.values(POLAR_CREDIT_PRODUCTS)
  ]
  return allProducts.find(p => p.productId === productId)
}

// Get credits amount for a product
export function getProductCredits(productId: string): number {
  const product = getProductById(productId)
  return product?.credits || 0
}
