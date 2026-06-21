const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

const DISTRICTS = [
  { name: "Ajmer", code: "AJ", region: "Central" },
  { name: "Alwar", code: "AL", region: "North" },
  { name: "Banswara", code: "BA", region: "South" },
  { name: "Baran", code: "BN", region: "South" },
  { name: "Barmer", code: "BR", region: "West" },
  { name: "Bharatpur", code: "BH", region: "North" },
  { name: "Bhilwara", code: "BW", region: "Central" },
  { name: "Bikaner", code: "BK", region: "West" },
  { name: "Bundi", code: "BU", region: "South" },
  { name: "Chittorgarh", code: "CH", region: "South" },
  { name: "Churu", code: "CR", region: "West" },
  { name: "Dausa", code: "DA", region: "North" },
  { name: "Dholpur", code: "DH", region: "North" },
  { name: "Dungarpur", code: "DU", region: "South" },
  { name: "Hanumangarh", code: "HA", region: "West" },
  { name: "Jaipur", code: "JP", region: "North" },
  { name: "Jaisalmer", code: "JS", region: "West" },
  { name: "Jalore", code: "JL", region: "West" },
  { name: "Jhalawar", code: "JH", region: "South" },
  { name: "Jhunjhunu", code: "JJ", region: "North" },
  { name: "Jodhpur", code: "JO", region: "West" },
  { name: "Karauli", code: "KR", region: "North" },
  { name: "Kota", code: "KO", region: "South" },
  { name: "Nagaur", code: "NA", region: "Central" },
  { name: "Pali", code: "PA", region: "West" },
  { name: "Pratapgarh", code: "PR", region: "South" },
  { name: "Rajsamand", code: "RA", region: "Central" },
  { name: "Sawai Madhopur", code: "SM", region: "North" },
  { name: "Sikar", code: "SI", region: "North" },
  { name: "Sirohi", code: "SR", region: "West" },
  { name: "Sri Ganganagar", code: "SG", region: "West" },
  { name: "Tonk", code: "TO", region: "Central" },
  { name: "Udaipur", code: "UD", region: "South" },
];

async function main() {
  console.log("🌱 Starting database seed...\n");

  // ── Seed Districts ──
  console.log("📌 Seeding districts...");
  let districtCount = 0;
  for (const district of DISTRICTS) {
    const existing = await prisma.district.findUnique({
      where: { code: district.code },
    });
    if (!existing) {
      await prisma.district.create({ data: district });
      districtCount++;
    }
  }
  console.log(`   ✅ ${districtCount} districts created (${DISTRICTS.length - districtCount} already existed)\n`);

  // ── Seed Super Admin ──
  console.log("👑 Seeding super admin...");
  const adminEmail = "admin@rajasthanracquetball.com";
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("Admin@123", 12);
    const user = await prisma.user.create({
      data: {
        email: adminEmail,
        passwordHash,
        role: "SUPER_ADMIN",
        emailVerified: true,
        isActive: true,
      },
    });
    console.log(`   ✅ Super admin created:`);
    console.log(`      Email:    ${adminEmail}`);
    console.log(`      Password: Admin@123`);
    console.log(`      Role:     SUPER_ADMIN\n`);
  } else {
    console.log(`   ⏭️  Super admin already exists (${adminEmail})\n`);
  }

  // ── Seed State Admin ──
  console.log("👤 Seeding state admin...");
  const stateAdminEmail = "state@rajasthanracquetball.com";
  const existingStateAdmin = await prisma.user.findUnique({
    where: { email: stateAdminEmail },
  });

  if (!existingStateAdmin) {
    const passwordHash = await bcrypt.hash("State@123", 12);
    await prisma.user.create({
      data: {
        email: stateAdminEmail,
        passwordHash,
        role: "STATE_ADMIN",
        emailVerified: true,
        isActive: true,
      },
    });
    console.log(`   ✅ State admin created:`);
    console.log(`      Email:    ${stateAdminEmail}`);
    console.log(`      Password: State@123\n`);
  } else {
    console.log(`   ⏭️  State admin already exists\n`);
  }

  // ── Seed Sample Players (optional, uncomment to use) ──
  // Create a few sample players for testing
  const jaipur = await prisma.district.findUnique({ where: { code: "JP" } });
  const jodhpur = await prisma.district.findUnique({ where: { code: "JO" } });

  if (jaipur && jodhpur) {
    const samplePlayers = [
      {
        email: "player1@test.com",
        fullName: "Rahul Sharma",
        districtId: jaipur.id,
        mobile: "9876543210",
      },
      {
        email: "player2@test.com",
        fullName: "Priya Patel",
        districtId: jodhpur.id,
        mobile: "9876543211",
      },
    ];

    for (const player of samplePlayers) {
      const existing = await prisma.user.findUnique({
        where: { email: player.email },
      });
      if (!existing) {
        const passwordHash = await bcrypt.hash("Player@123", 12);
        const user = await prisma.user.create({
          data: {
            email: player.email,
            passwordHash,
            role: "PLAYER",
            emailVerified: true,
          },
        });
        const playerNumber = `PLR${new Date().getFullYear()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
        await prisma.player.create({
          data: {
            userId: user.id,
            playerNumber,
            fullName: player.fullName,
            email: player.email,
            mobile: player.mobile,
            dateOfBirth: new Date("1998-06-15"),
            gender: player.fullName.includes("Priya") ? "FEMALE" : "MALE",
            districtId: player.districtId,
          },
        });
        console.log(`   ✅ Sample player created: ${player.fullName}`);
      }
    }
  }

  // ── Seed Sample Coach ──
  const coachEmail = "coach1@test.com";
  const existingCoach = await prisma.user.findUnique({
    where: { email: coachEmail },
  });

  if (!existingCoach && jaipur) {
    const passwordHash = await bcrypt.hash("Coach@123", 12);
    const user = await prisma.user.create({
      data: {
        email: coachEmail,
        passwordHash,
        role: "COACH",
        emailVerified: true,
      },
    });
    const coachNumber = `COA${new Date().getFullYear()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    await prisma.coach.create({
      data: {
        userId: user.id,
        coachNumber,
        fullName: "Vikram Singh",
        email: coachEmail,
        mobile: "9876543212",
        qualification: "NIS Certified Coach",
        experience: 8,
        certification: "Level 2 Racquetball Coach",
        specialization: "Singles & Doubles",
        districtId: jaipur.id,
      },
    });
    console.log(`   ✅ Sample coach created: Vikram Singh`);
  }

  console.log("\n🎉 Seed completed successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Seed failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
