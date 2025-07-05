import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const portfolioData = [
  {
    id: 1,
    title: 'Abstract Forms',
    category: 'graphic design',
    subcategory: 'Posters',
    imageUrl: 'https://placehold.co/800x600.png',
    description: 'A series of posters exploring abstract geometric forms and vibrant color palettes.',
    width: 800,
    height: 600,
    date: 'March 2024',
  },
  {
    id: 2,
    title: 'Urban Decay',
    category: 'photography',
    imageUrl: 'https://placehold.co/600x800.png',
    description: 'A photographic journey through abandoned urban spaces, capturing beauty in decay.',
    width: 600,
    height: 800,
    date: 'February 2024',
  },
  {
    id: 3,
    title: 'Fragmented Realities',
    category: 'collage',
    imageUrl: 'https://placehold.co/800x800.png',
    description: 'Digital collages that blend vintage imagery with futuristic elements to create surreal narratives.',
    width: 800,
    height: 800,
    date: 'January 2024',
  },
  {
    id: 4,
    title: 'Minimalist Branding',
    category: 'graphic design',
    subcategory: 'Branding',
    imageUrl: 'https://placehold.co/800x600.png',
    description: 'A complete branding package for a startup, focusing on clean lines and minimalist aesthetics.',
    width: 800,
    height: 600,
    date: 'December 2023',
  },
  {
    id: 5,
    title: 'Nature\'s Portrait',
    category: 'photography',
    imageUrl: 'https://placehold.co/600x800.png',
    description: 'Capturing the serene and powerful moments of nature in a series of portraits.',
    width: 600,
    height: 800,
    date: 'November 2023',
  },
  {
    id: 6,
    title: 'Retro Dreams',
    category: 'collage',
    imageUrl: 'https://placehold.co/800x800.png',
    description: 'A collection of collages that evoke a sense of nostalgia with a modern twist.',
    width: 800,
    height: 800,
    date: 'October 2023',
  },
  {
    id: 7,
    title: 'Typographic Posters',
    category: 'graphic design',
    subcategory: 'Posters',
    imageUrl: 'https://placehold.co/600x800.png',
    description: 'Experimental typography poster series.',
    width: 600,
    height: 800,
    date: 'September 2023',
  },
  {
    id: 8,
    title: 'Street Moments',
    category: 'photography',
    imageUrl: 'https://placehold.co/800x600.png',
    description: 'Candid street photography from travels around the world.',
    width: 800,
    height: 600,
    date: 'August 2023',
  },
  {
    id: 9,
    title: 'Paper Worlds',
    category: 'collage',
    imageUrl: 'https://placehold.co/800x800.png',
    description: 'Intricate paper collages creating miniature worlds.',
    width: 800,
    height: 800,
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
    imageUrl: 'https://placehold.co/1200x600.png',
    imageHint: 'branding moodboard',
    content: [
      'Every branding project is a unique journey. It starts not with colors or fonts, but with a story. For this particular tech startup, the story was about connecting disparate ideas into a cohesive whole. Our first step was a series of intensive workshops with the client to understand their core values, their target audience, and their vision for the future.',
      'With a solid strategy in place, we moved to the visual exploration phase. We developed three distinct visual concepts, each representing a different facet of the brand\'s personality. This involved creating mood boards, sketching logos, and experimenting with color palettes. The client was an active participant in this process, providing invaluable feedback that helped us refine our direction.',
      'The chosen concept was one that balanced professionalism with a touch of creative disruption. The final logo is a testament to this, combining clean geometric forms with an unexpected twist. The color palette is modern and energetic, designed to stand out in a crowded digital landscape. This project was a reminder that great branding is a collaboration, a fusion of client insight and creative execution.'
    ],
  },
  {
    slug: 'building-a-collage',
    title: 'Step-by-Step: The Art of Digital Collage',
    date: 'June 28, 2024',
    category: 'Tutorial',
    author: 'Jesús Konde',
    excerpt: 'Follow along as I break down the process of creating a surreal digital collage, from sourcing images to final touches.',
    imageUrl: 'https://placehold.co/1200x600.png',
    imageHint: 'digital collage',
    content: [
      'Digital collage is a medium of infinite possibilities. It\'s about finding harmony in chaos, weaving together disparate elements to create a new reality. My process always begins with a hunt for materials. I scour digital archives, stock photo sites, and my own collection of photographs for images that spark an idea.',
      'Once I have a library of potential elements, I open up Photoshop and start experimenting. The key is not to have a rigid plan. I let the images guide me, layering, masking, and blending until a narrative begins to emerge. I often start with a central figure or landscape and build the world around it. Color and light are crucial at this stage; I use adjustment layers to ensure all the elements feel like they belong in the same world.',
      'The final stage is all about refinement. I add textures, shadows, and highlights to give the piece depth. I might add a final color grade to unify the entire composition. The beauty of collage is that there\'s no right or wrong way to do it. It\'s a playful exploration, and I encourage you to experiment and find your own unique voice.'
    ],
  },
  {
    slug: 'concrete-verses',
    title: 'Concrete Verses',
    date: 'May 20, 2024',
    category: 'Poetry',
    author: 'Jesús Konde',
    excerpt: 'A short collection of poems inspired by the urban landscape, the lines of buildings, and the stories hidden in the streets.',
    imageUrl: 'https://placehold.co/1200x600.png',
    imageHint: 'urban poetry',
    content: [
      '**I. Skyline Haiku**\n\nGlass and steel reach high,\nSilent giants touch the clouds,\nSun sets, windows weep.',
      '**II. Asphalt River**\n\nThe street flows onward,\nA river of yellow lines,\nCarrying dreams home.',
      '**III. Graffiti Heart**\n\nA splash of red paint,\nOn a wall of tired gray brick,\nA whispered name, a love.',
    ],
  },
  {
    slug: 'backstage-photo-shoot',
    title: 'The Unseen Shot: A Photography Backstage',
    date: 'April 10, 2024',
    category: 'Behind the Scenes',
    author: 'Jesús Konde',
    excerpt: 'A look at what goes on behind the camera during one of my urban photography sessions. It\'s more than just pointing and shooting.',
    imageUrl: 'https://placehold.co/1200x600.png',
    imageHint: 'camera gear',
    content: [
      'Many people see the final photograph, but few see the process that leads to it. An urban photography session is a mix of planning and serendipity. I start by scouting locations, looking for interesting light, textures, and compositions. I might visit a spot several times at different times of day to see how the light changes.',
      'On the day of the shoot, patience is key. I might wait for a long time for the right person to walk into the frame, or for a cloud to pass. It\'s a meditative process. I try to be an invisible observer, capturing candid moments without disturbing the scene. My gear is minimal—usually one camera and one or two prime lenses—to keep me mobile and unobtrusive.',
      'The editing process is where the story is finalized. This is where I fine-tune the colors, contrast, and composition to evoke the feeling I had when I took the shot. Each photo in the "Urban Decay" series went through this careful process, transforming a simple observation into a piece of art.'
    ],
  },
];


async function main() {
  console.log(`Start seeding ...`);
  
  await prisma.portfolioItem.deleteMany();
  console.log('Deleted all portfolio items.');

  console.log('Seeding portfolio items...');
  for (const item of portfolioData) {
    const { id, ...data } = item;
    const portfolioItem = await prisma.portfolioItem.create({
      data: data,
    });
    console.log(`Created portfolio item with id: ${portfolioItem.id}`);
  }
  
  await prisma.post.deleteMany();
  console.log('Deleted all posts.');

  console.log('Seeding blog posts...');
  for (const postData of blogData) {
    const post = await prisma.post.create({
      data: {
        ...postData,
        content: JSON.stringify(postData.content)
      },
    });
    console.log(`Created post with id: ${post.id}`);
  }

  console.log(`Seeding finished.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
