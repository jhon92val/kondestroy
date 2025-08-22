
import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import 'dotenv/config'

// Use a service account
const serviceAccount = JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS!);

initializeApp({
  credential: cert(serviceAccount),
  projectId: 'konde-portfolio-k7kk0',
});

const db = getFirestore();
const auth = getAuth();

const portfolioItems = [
    {
      id: 1,
      title: "Abstract Forms",
      slug: "abstract-forms",
      description: "A series of posters exploring the relationship between geometric shapes and organic textures.",
      category: "graphic design",
      subcategory: "Posters",
      date: "August 2023",
      imageUrls: JSON.stringify([
        { imageUrl: "https://placehold.co/800x800.png", width: 800, height: 800 },
        { imageUrl: "https://placehold.co/800x800.png", width: 800, height: 800 }
      ]),
    },
    {
        id: 2,
        title: "Urban Exposure",
        slug: "urban-exposure",
        description: "Double exposure photography capturing the chaotic harmony of city life.",
        category: "photography",
        date: "June 2023",
        imageUrls: JSON.stringify([
            { imageUrl: "https://placehold.co/800x800.png", width: 800, height: 800 }
        ]),
    },
    {
        id: 3,
        title: "Retrograde",
        slug: "retrograde",
        description: "A collage series blending vintage space illustrations with modern fashion photography.",
        category: "collage",
        date: "May 2023",
        imageUrls: JSON.stringify([
          { imageUrl: "https://placehold.co/800x800.png", width: 800, height: 800 }
        ]),
    },
    {
        id: 4,
        title: "Nature's Palette",
        slug: "natures-palette",
        description: "Landscape photography focusing on the vibrant colors of the natural world.",
        category: "photography",
        date: "April 2023",
        imageUrls: JSON.stringify([
          { imageUrl: "https://placehold.co/800x800.png", width: 800, height: 800 }
        ]),
    },
    {
        id: 5,
        title: "Brand Identity for 'Nómada'",
        slug: "nomada-branding",
        description: "Complete brand identity design for a sustainable travel company, including logo, color palette, and typography.",
        category: "graphic design",
        subcategory: "Branding",
        date: "March 2023",
        imageUrls: JSON.stringify([
          { imageUrl: "https://placehold.co/800x800.png", width: 800, height: 800 },
          { imageUrl: "https://placehold.co/800x800.png", width: 800, height: 800 },
          { imageUrl: "https://placehold.co/800x800.png", width: 800, height: 800 }
        ]),
    },
    {
        id: 6,
        title: "Dreamscapes",
        slug: "dreamscapes",
        description: "Surreal collages that merge architectural elements with ethereal cloud formations.",
        category: "collage",
        date: "February 2023",
        imageUrls: JSON.stringify([
          { imageUrl: "https://placehold.co/800x800.png", width: 800, height: 800 }
        ]),
    },
    {
        id: 7,
        title: "The Minimalist",
        slug: "the-minimalist",
        description: "A series of posters that uses minimal elements to convey complex emotions.",
        category: "graphic design",
        subcategory: "Posters",
        date: "January 2023",
        imageUrls: JSON.stringify([
          { imageUrl: "https://placehold.co/800x800.png", width: 800, height: 800 }
        ]),
    },
    {
        id: 8,
        title: "Street Portraits",
        slug: "street-portraits",
        description: "Candid portraits of strangers, capturing fleeting moments of humanity on the streets.",
        category: "photography",
        date: "December 2022",
        imageUrls: JSON.stringify([
          { imageUrl: "https://placehold.co/800x800.png", width: 800, height: 800 }
        ]),
    }
  ];
  
  const posts = [
    {
      id: 1,
      title: "My Creative Process: From Idea to Execution",
      slug: "my-creative-process",
      category: "Creativity",
      author: "Jesús Konde",
      date: "October 26, 2023",
      excerpt: "A deep dive into how I approach new projects, find inspiration, and bring my ideas to life. From the initial spark to the final touches, I'll walk you through my creative journey.",
      content: "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. ...</p>",
      imageUrls: JSON.stringify([
        { imageUrl: "https://placehold.co/1200x675.png", width: 1200, height: 675 }
      ]),
      imageHint: "creative process",
      views: 1520,
    },
    {
      id: 2,
      title: "The Power of Color in Graphic Design",
      slug: "power-of-color",
      category: "Design",
      author: "Jesús Konde",
      date: "September 15, 2023",
      excerpt: "Color is more than just aesthetics; it's a powerful communication tool. In this post, we'll explore color theory and how to use it effectively in your design projects.",
      content: "<p>Color theory is a fundamental aspect of design...</p>",
      imageUrls: JSON.stringify([
        { imageUrl: "https://placehold.co/1200x675.png", width: 1200, height: 675 }
      ]),
      imageHint: "color palette",
      views: 2340,
    },
    {
        id: 3,
        title: "A Beginner's Guide to Double Exposure Photography",
        slug: "double-exposure-guide",
        category: "Photography",
        author: "Jesús Konde",
        date: "August 02, 2023",
        excerpt: "Learn the basics of creating stunning double exposure photographs, both in-camera and with post-processing software. A step-by-step tutorial for aspiring photographers.",
        content: "<p>Double exposure is a classic technique that has found new life...</p>",
        imageUrls: JSON.stringify([
          { imageUrl: "https://placehold.co/1200x675.png", width: 1200, height: 675 }
        ]),
        imageHint: "double exposure",
        views: 1890,
    },
    {
        id: 4,
        title: "Finding Beauty in Imperfection: The Art of Collage",
        slug: "art-of-collage",
        category: "Collage",
        author: "Jesús Konde",
        date: "July 21, 2023",
        excerpt: "Collage is a medium of discovery and surprise. This post explores the history of collage and how to create compelling compositions from disparate elements.",
        content: "<p>The art of collage is about juxtaposition and storytelling...</p>",
        imageUrls: JSON.stringify([
            { imageUrl: "https://placehold.co/1200x675.png", width: 1200, height: 675 }
        ]),
        imageHint: "collage art",
        views: 980,
    },
    {
        id: 5,
        title: "Branding Spotlight: The Nómada Project",
        slug: "nomada-project",
        category: "Branding",
        author: "Jesús Konde",
        date: "June 05, 2023",
        excerpt: "A behind-the-scenes look at the branding process for Nómada, a sustainable travel company. From initial concepts to the final brand guidelines.",
        content: "<p>Creating the brand identity for Nómada was a rewarding challenge...</p>",
        imageUrls: JSON.stringify([
            { imageUrl: "https://placehold.co/1200x675.png", width: 1200, height: 675 }
        ]),
        imageHint: "branding moodboard",
        views: 3120,
    },
    {
        id: 6,
        title: "Top 5 Composition Tips for Better Photos",
        slug: "composition-tips",
        category: "Photography",
        author: "Jesús Konde",
        date: "May 11, 2023",
        excerpt: "Elevate your photography with these five essential composition techniques. From the rule of thirds to leading lines, these tips will help you create more dynamic and engaging images.",
        content: "<p>Composition is the backbone of a great photograph...</p>",
        imageUrls: JSON.stringify([
            { imageUrl: "https://placehold.co/1200x675.png", width: 1200, height: 675 }
        ]),
        imageHint: "photography composition",
        views: 4500,
    }
  ];

const products = [
    {
        id: 1,
        name: "Abstract Forms Print #1",
        description: "High-quality giclée print of the first piece in the 'Abstract Forms' series. Printed on archival matte paper.",
        price: 45.00,
        stock: 50,
        category: "Prints",
        imageUrls: JSON.stringify(["https://placehold.co/600x600.png", "https://placehold.co/600x600.png"]),
    },
    {
        id: 2,
        name: "Urban Exposure T-Shirt",
        description: "Comfortable and stylish t-shirt featuring a design from the 'Urban Exposure' photography series. 100% organic cotton.",
        price: 29.99,
        stock: 100,
        category: "Apparel",
        imageUrls: JSON.stringify(["https://placehold.co/600x600.png"]),
    },
    {
        id: 3,
        name: "Dreamscapes Sticker Pack",
        description: "A set of 5 high-quality, weather-proof vinyl stickers from the 'Dreamscapes' collage series.",
        price: 12.50,
        stock: 200,
        category: "Accessories",
        imageUrls: JSON.stringify(["https://placehold.co/600x600.png"]),
    },
    {
        id: 4,
        name: "Nature's Palette Postcard Set",
        description: "A set of 10 postcards featuring stunning photographs from the 'Nature's Palette' series.",
        price: 18.00,
        stock: 80,
        category: "Stationery",
        imageUrls: JSON.stringify(["https://placehold.co/600x600.png"]),
    },
    {
        id: 5,
        name: "The Minimalist Tote Bag",
        description: "Durable canvas tote bag with a minimalist design. Perfect for carrying books, groceries, or art supplies.",
        price: 22.00,
        stock: 0,
        category: "Accessories",
        imageUrls: JSON.stringify(["https://placehold.co/600x600.png"]),
    },
    {
        id: 6,
        name: "'Art of Collage' Zine",
        description: "A self-published zine that expands on the blog post, featuring more examples, techniques, and artist interviews.",
        price: 15.00,
        stock: 120,
        category: "Books",
        imageUrls: JSON.stringify(["https://placehold.co/600x600.png"]),
    }
];

async function seedCollection(collectionName: string, data: any[]) {
    const collectionRef = db.collection(collectionName);
    const batch = db.batch();

    const snapshot = await collectionRef.get();
    if (!snapshot.empty) {
        console.log(`Collection ${collectionName} already has data. Skipping seeding.`);
        return;
    }

    data.forEach(item => {
        const docRef = collectionRef.doc(item.slug || String(item.id));
        batch.set(docRef, item);
    });

    await batch.commit();
    console.log(`Seeded ${data.length} documents into ${collectionName}`);
}

async function main() {
    try {
        console.log('Creating admin user...');
        await auth.createUser({
            email: 'admin@example.com',
            password: 'password',
            displayName: 'Admin User',
            emailVerified: true,
            disabled: false,
        });
        console.log('Admin user created successfully.');
    } catch (error: any) {
        if (error.code === 'auth/email-already-exists') {
            console.log('Admin user already exists. Skipping creation.');
        } else {
            console.error('Error creating admin user:', error);
            return;
        }
    }

    console.log('Starting to seed collections...');
    await seedCollection('portfolio', portfolioItems);
    await seedCollection('posts', posts);
    await seedCollection('products', products);
    console.log('Database seeding completed successfully.');
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
