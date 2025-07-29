import { db } from './index';
import { portfolioItems, posts, products as productsTable, users } from './schema';
import bcrypt from 'bcryptjs';

const portfolioData = [
  {
    title: 'Abstract Forms',
    category: 'graphic design',
    subcategory: 'Posters',
    imageUrls: JSON.stringify([
      { imageUrl: 'https://placehold.co/800x600.png', width: 800, height: 600 },
      { imageUrl: 'https://placehold.co/600x800.png', width: 600, height: 800 },
    ]),
    description: 'A series of posters exploring abstract geometric forms and vibrant color palettes.',
    date: 'March 2024',
  },
  {
    title: 'Urban Decay',
    category: 'photography',
    subcategory: null,
    imageUrls: JSON.stringify([
      { imageUrl: 'https://placehold.co/600x800.png', width: 600, height: 800 },
    ]),
    description: 'A photographic journey through abandoned urban spaces, capturing beauty in decay.',
    date: 'February 2024',
  },
  {
    title: 'Fragmented Realities',
    category: 'collage',
    subcategory: null,
    imageUrls: JSON.stringify([
      { imageUrl: 'https://placehold.co/800x800.png', width: 800, height: 800 },
    ]),
    description: 'Digital collages that blend vintage imagery with futuristic elements to create surreal narratives.',
    date: 'January 2024',
  },
  {
    title: 'Minimalist Branding',
    category: 'graphic design',
    subcategory: 'Branding',
    imageUrls: JSON.stringify([
      { imageUrl: 'https://placehold.co/800x600.png', width: 800, height: 600 },
    ]),
    description: 'A complete branding package for a startup, focusing on clean lines and minimalist aesthetics.',
    date: 'December 2023',
  },
  {
    title: "Nature's Portrait",
    category: 'photography',
    subcategory: null,
    imageUrls: JSON.stringify([
      { imageUrl: 'https://placehold.co/600x800.png', width: 600, height: 800 },
    ]),
    description: 'Capturing the serene and powerful moments of nature in a series of portraits.',
    date: 'November 2023',
  },
  {
    title: 'Retro Dreams',
    category: 'collage',
    subcategory: null,
    imageUrls: JSON.stringify([
      { imageUrl: 'https://placehold.co/800x800.png', width: 800, height: 800 },
    ]),
    description: 'A collection of collages that evoke a sense of nostalgia with a modern twist.',
    date: 'October 2023',
  },
  {
    title: 'Typographic Posters',
    category: 'graphic design',
    subcategory: 'Posters',
    imageUrls: JSON.stringify([
      { imageUrl: 'https://placehold.co/600x800.png', width: 600, height: 800 },
    ]),
    description: 'Experimental typography poster series.',
    date: 'September 2023',
  },
  {
    title: 'Street Moments',
    category: 'photography',
    subcategory: null,
    imageUrls: JSON.stringify([
      { imageUrl: 'https://placehold.co/800x600.png', width: 800, height: 600 },
    ]),
    description: 'Candid street photography from travels around the world.',
    date: 'August 2023',
  },
  {
    title: 'Paper Worlds',
    category: 'collage',
    subcategory: null,
    imageUrls: JSON.stringify([
      { imageUrl: 'https://placehold.co/800x800.png', width: 800, height: 800 },
    ]),
    description: 'Intricate paper collages creating miniature worlds.',
    date: 'July 2023',
  },
];

const blogData = [
  {
    slug: 'backstage-branding-project',
    title: 'Behind the Scenes: A Branding Project',
    date: 'July 15, 2024',
    category: 'Branding',
    author: 'Jesús Konde',
    excerpt: 'A deep dive into the creative process behind the recent branding project for a tech startup. From initial concepts to the final identity.',
    imageUrls: JSON.stringify([{ imageUrl: 'https://placehold.co/1200x600.png', width: 1200, height: 600 }]),
    imageHint: 'branding moodboard',
    content: [
      "<p>Every branding project is a unique journey. It starts not with colors or fonts, but with a story. For this particular tech startup, the story was about connecting disparate ideas into a cohesive whole. Our first step was a series of intensive workshops with the client to understand their core values, their target audience, and their vision for the future.</p>",
      "<p>With a solid strategy in place, we moved to the visual exploration phase. We developed three distinct visual concepts, each representing a different facet of the brand's personality. This involved creating mood boards, sketching logos, and experimenting with color palettes. The client was an active participant in this process, providing invaluable feedback that helped us refine our direction.</p>",
      "<p>The chosen concept was one that balanced professionalism with a touch of creative disruption. The final logo is a testament to this, combining clean geometric forms with an unexpected twist. The color palette is modern and energetic, designed to stand out in a crowded digital landscape. This project was a reminder that great branding is a collaboration, a fusion of client insight and creative execution.</p>"
    ].join(''),
    views: Math.floor(Math.random() * 2500) + 100,
  },
  {
    slug: 'building-a-collage',
    title: 'Step-by-Step: The Art of Digital Collage',
    date: 'June 28, 2024',
    category: 'Tutorial',
    author: 'Jesús Konde',
    excerpt: 'Follow along as I break down the process of creating a surreal digital collage, from sourcing images to final touches.',
    imageUrls: JSON.stringify([{ imageUrl: 'https://placehold.co/1200x600.png', width: 1200, height: 600 }]),
    imageHint: 'digital collage',
    content: [
      "<p>Digital collage is a medium of infinite possibilities. It's about finding harmony in chaos, weaving together disparate elements to create a new reality. My process always begins with a hunt for materials. I scour digital archives, stock photo sites, and my own collection of photographs for images that spark an idea.</p>",
      "<p>Once I have a library of potential elements, I open up Photoshop and start experimenting. The key is not to have a rigid plan. I let the images guide me, layering, masking, and blending until a narrative begins to emerge. I often start with a central figure or landscape and build the world around it. Color and light are crucial at this stage; I use adjustment layers to ensure all the elements feel like they belong in the same world.</p>",
      "<p>The final stage is all about refinement. I add textures, shadows, and highlights to give the piece depth. I might add a final color grade to unify the entire composition. The beauty of collage is that there's no right or wrong way to do it. It's a playful exploration, and I encourage you to experiment and find your own unique voice.</p>"
    ].join(''),
    views: Math.floor(Math.random() * 2500) + 100,
  },
  {
    slug: 'concrete-verses',
    title: 'Concrete Verses',
    date: 'May 20, 2024',
    category: 'Poetry',
    author: 'Jesús Konde',
    excerpt: 'A short collection of poems inspired by the urban landscape, the lines of buildings, and the stories hidden in the streets.',
    imageUrls: JSON.stringify([{ imageUrl: 'https://placehold.co/1200x600.png', width: 1200, height: 600 }]),
    imageHint: 'urban poetry',
    content: [
      '<p><strong>I. Skyline Haiku</strong><br><br>Glass and steel reach high,<br>Silent giants touch the clouds,<br>Sun sets, windows weep.</p>',
      '<p><strong>II. Asphalt River</strong><br><br>The street flows onward,<br>A river of yellow lines,<br>Carrying dreams home.</p>',
      '<p><strong>III. Graffiti Heart</strong><br><br>A splash of red paint,<br>On a wall of tired gray brick,<br>A whispered name, a love.</p>',
    ].join(''),
    views: Math.floor(Math.random() * 2500) + 100,
  },
  {
    slug: 'backstage-photo-shoot',
    title: 'The Unseen Shot: A Photography Backstage',
    date: 'April 10, 2024',
    category: 'Behind the Scenes',
    author: 'Jesús Konde',
    excerpt: "A look at what goes on behind the camera during one of my urban photography sessions. It's more than just pointing and shooting.",
    imageUrls: JSON.stringify([{ imageUrl: 'https://placehold.co/1200x600.png', width: 1200, height: 600 }]),
    imageHint: 'camera gear',
    content: [
      "<p>Many people see the final photograph, but few see the process that leads to it. An urban photography session is a mix of planning and serendipity. I start by scouting locations, looking for interesting light, textures, and compositions. I might visit a spot several times at different times of day to see how the light changes.</p>",
      "<p>On the day of the shoot, patience is key. I might wait for a long time for the right person to walk into the frame, or for a cloud to pass. It's a meditative process. I try to be an invisible observer, capturing candid moments without disturbing the scene. My gear is minimal—usually one camera and one or two prime lenses—to keep me mobile and unobtrusive.</p>",
      "<p>The editing process is where the story is finalized. This is where I fine-tune the colors, contrast, and composition to evoke the feeling I had when I took the shot. Each photo in the \"Urban Decay\" series went through this careful process, transforming a simple observation into a piece of art.</p>"
    ].join(''),
    views: Math.floor(Math.random() * 2500) + 100,
  },
];

const productData = [
  {
    name: "Abstract Forms Print",
    description: "High-quality giclée print of the 'Abstract Forms' artwork. Printed on 200gsm archival paper with a matte finish, this piece brings a vibrant and modern touch to any space. Available in multiple sizes to fit your needs.",
    price: 45.00,
    stock: 100,
    imageUrls: JSON.stringify([
        'https://placehold.co/600x600.png',
        'https://placehold.co/600x600.png',
        'https://placehold.co/600x800.png'
    ]),
  },
  {
    name: "Urban Decay Coffee Table Book",
    description: "A hardcover book featuring the full 'Urban Decay' photography series. Contains 120 pages of high-resolution images with a premium matte finish. A perfect conversation starter for your living room.",
    price: 75.00,
    stock: 50,
    imageUrls: JSON.stringify(['https://placehold.co/600x600.png']),
  },
  {
    name: "Fragmented Realities T-Shirt",
    description: "100% organic cotton t-shirt with a high-resolution DTG print of a 'Fragmented Realities' collage. Soft, comfortable, and a true statement piece. Unisex sizing.",
    price: 35.00,
    stock: 200,
    imageUrls: JSON.stringify([
        'https://placehold.co/600x600.png',
        'https://placehold.co/600x600.png'
    ]),
  },
  {
    name: "Konde Logo Tote Bag",
    description: "Durable and spacious canvas tote bag featuring the minimalist Konde logo. Perfect for carrying books, groceries, or art supplies. Reinforced stitching for extra durability.",
    price: 25.00,
    stock: 150,
    imageUrls: JSON.stringify(['https://placehold.co/600x600.png']),
  },
  {
    name: "Set of 4 Typographic Postcards",
    description: "A set of four A6 postcards featuring designs from the 'Typographic Posters' series. Printed on heavy cardstock, they are perfect for sending or framing.",
    price: 15.00,
    stock: 300,
    imageUrls: JSON.stringify([
        'https://placehold.co/600x600.png',
        'https://placehold.co/600x600.png',
        'https://placehold.co/600x600.png',
        'https://placehold.co/600x600.png'
    ]),
  },
  {
    name: "Limited Edition 'Paper Worlds' Print",
    description: "A signed, limited edition (1 of 50) print of a 'Paper Worlds' collage. Comes with a certificate of authenticity. Printed on museum-quality paper for exceptional longevity.",
    price: 150.00,
    stock: 8,
    imageUrls: JSON.stringify(['https://placehold.co/600x600.png']),
  }
];


async function main() {
  try {
    console.log(`Start seeding ...`);
    
    console.log('Clearing existing data...');
    try {
      await db.delete(posts);
      await db.delete(portfolioItems);
      await db.delete(productsTable);
      await db.delete(users);
    } catch (e) {
        console.warn('Could not clear all tables, probably because they do not exist yet. This is expected on first run.');
    }

    console.log('Seeding admin user...');
    const hashedPassword = await bcrypt.hash('password', 10);
    await db.insert(users).values({
      name: 'Admin User',
      email: 'admin@example.com',
      hashedPassword,
    });
    
    console.log('Seeding portfolio items...');
    await db.insert(portfolioItems).values(portfolioData);
    
    console.log('Seeding blog posts...');
    await db.insert(posts).values(
      blogData.map(post => ({
        ...post,
        views: post.views || Math.floor(Math.random() * 2500) + 100,
      }))
    );

    console.log('Seeding products...');
    await db.insert(productsTable).values(productData);

    console.log(`Seeding finished. 1 admin user, ${portfolioData.length} portfolio items, ${blogData.length} posts, and ${productData.length} products added.`);
  } catch (error) {
    console.error('Error during seeding:', error);
    console.error('Hint: The database tables might not exist. Please run "npm run db:push" to create them before seeding.');
    process.exit(1);
  }
}

main();
