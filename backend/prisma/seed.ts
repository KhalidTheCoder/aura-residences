import { PrismaClient } from '@prisma/client';

/**
 * Database seeder - Initializes database with sample data
 * Run with: npm run db:seed
 */
const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Starting database seeding...');

  try {
    // Delete existing data (careful in production!)
    await prisma.lead.deleteMany();
    await prisma.flat.deleteMany();
    await prisma.floor.deleteMany();
    await prisma.building.deleteMany();

    // Create a building
    const building = await prisma.building.create({
      data: {
        name: 'Haus 4',
        floors: {
          create: [
            {
              level: 0,
              label: 'Ground Floor',
              baseZ: 0.0,
              flats: {
                create: [
                  {
                    name: 'Wohnung 4.001',
                    rooms: 3.5,
                    area: 120.5,
                    price: 250000,
                    status: 'AVAILABLE',
                    geometry: [{ x: 0, y: 0, w: 100, d: 80, h: 300 }],
                  },
                  {
                    name: 'Wohnung 4.002',
                    rooms: 2.0,
                    area: 85.0,
                    price: 180000,
                    status: 'AVAILABLE',
                    geometry: [{ x: 100, y: 0, w: 80, d: 80, h: 300 }],
                  },
                ],
              },
            },
            {
              level: 1,
              label: 'First Floor',
              baseZ: 3.2,
              flats: {
                create: [
                  {
                    name: 'Wohnung 4.101',
                    rooms: 4.0,
                    area: 140.0,
                    price: 300000,
                    status: 'RESERVED',
                    geometry: [{ x: 0, y: 0, w: 100, d: 80, h: 300 }],
                  },
                ],
              },
            },
          ],
        },
      },
      include: {
        floors: {
          include: {
            flats: true,
          },
        },
      },
    });

    console.log('✓ Building created:', building.name);

    // Create sample leads
    const leads = await prisma.lead.createMany({
      data: [
        {
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+49123456789',
          message: 'Interested in the ground floor apartments',
          status: 'NEW',
          flatId: building.floors[0].flats[0].id,
        },
        {
          name: 'Jane Smith',
          email: 'jane@example.com',
          phone: '+49987654321',
          message: 'Looking for a 2-room apartment',
          status: 'CONTACTED',
          flatId: building.floors[0].flats[1].id,
        },
      ],
    });

    console.log(`✓ ${leads.count} leads created`);

    console.log('✅ Database seeding completed successfully');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

void main().catch((error: unknown) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
