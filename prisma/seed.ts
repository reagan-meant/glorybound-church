import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
    // Seed Admin User
    const adminPassword = await bcrypt.hash('admin123', 12)
    const admin = await prisma.user.upsert({
        where: { email: 'admin@olives.org' },
        update: {},
        create: {
            email: 'admin@olives.org',
            name: 'Pastor Mugisha David',
            passwordHash: adminPassword,
            role: 'ADMIN',
        },
    })
    console.log({ admin })

    // Seed Clerk User
    const clerkPassword = await bcrypt.hash('clerk123', 12)
    const clerk = await prisma.user.upsert({
        where: { email: 'clerk@olives.org' },
        update: {},
        create: {
            email: 'clerk@olives.org',
            name: 'Namutebi Grace',
            passwordHash: clerkPassword,
            role: 'CLERK',
        },
    })
    console.log({ clerk })

    // Seed Members
    const member1 = await prisma.member.create({
        data: {
            firstName: 'Kato',
            lastName: 'Emmanuel',
            email: 'kato.emmanuel@gmail.com',
            status: 'ACTIVE',
            maritalStatus: 'MARRIED',
            joinedDate: new Date('2020-01-15'),
            baptismDate: new Date('2020-01-15'),
            professionOfFaith: false,
            phone: '+256 772 456 789',
        },
    })

    const member2 = await prisma.member.create({
        data: {
            firstName: 'Nakamya',
            lastName: 'Sarah',
            email: 'nakamya.sarah@gmail.com',
            status: 'ACTIVE',
            maritalStatus: 'SINGLE',
            joinedDate: new Date('2021-03-10'),
            professionOfFaith: true,
            phone: '+256 701 234 567',
        },
    })

    const member3 = await prisma.member.create({
        data: {
            firstName: 'Ssempijja',
            lastName: 'Robert',
            status: 'TRANSFERRED_OUT',
            maritalStatus: 'WIDOWED',
            joinedDate: new Date('2019-05-20'),
            professionOfFaith: false,
        },
    })

    const member4 = await prisma.member.create({
        data: {
            firstName: 'Namubiru',
            lastName: 'Patricia',
            email: 'namubiru.p@yahoo.com',
            status: 'ACTIVE',
            maritalStatus: 'MARRIED',
            joinedDate: new Date('2018-07-22'),
            baptismDate: new Date('2018-07-22'),
            professionOfFaith: false,
            phone: '+256 752 890 123',
        },
    })

    const member5 = await prisma.member.create({
        data: {
            firstName: 'Mukasa',
            lastName: 'Joseph',
            email: 'mukasa.joseph@outlook.com',
            status: 'ACTIVE',
            maritalStatus: 'SINGLE',
            joinedDate: new Date('2022-09-03'),
            baptismDate: new Date('2022-09-03'),
            professionOfFaith: false,
            phone: '+256 780 345 678',
        },
    })

    const member6 = await prisma.member.create({
        data: {
            firstName: 'Achieng',
            lastName: 'Florence',
            email: 'achieng.flo@gmail.com',
            status: 'ACTIVE',
            maritalStatus: 'MARRIED',
            joinedDate: new Date('2017-04-15'),
            baptismDate: new Date('2015-12-20'),
            professionOfFaith: false,
            phone: '+256 704 567 890',
        },
    })

    const member7 = await prisma.member.create({
        data: {
            firstName: 'Tumusiime',
            lastName: 'Daniel',
            status: 'MISSING',
            maritalStatus: 'DIVORCED',
            joinedDate: new Date('2016-02-28'),
            professionOfFaith: true,
        },
    })

    const member8 = await prisma.member.create({
        data: {
            firstName: 'Nabatanzi',
            lastName: 'Ruth',
            email: 'nabatanzi.ruth@gmail.com',
            status: 'ACTIVE',
            maritalStatus: 'SINGLE',
            joinedDate: new Date('2023-01-07'),
            baptismDate: new Date('2023-01-07'),
            professionOfFaith: false,
            phone: '+256 778 901 234',
        },
    })

    console.log({ member1, member2, member3, member4, member5, member6, member7, member8 })

    // Seed Events
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    const nextSabbath = new Date(today)
    nextSabbath.setDate(nextSabbath.getDate() + ((6 - today.getDay() + 7) % 7 || 7))
    const nextWeek = new Date(today)
    nextWeek.setDate(nextWeek.getDate() + 7)
    const nextMonth = new Date(today)
    nextMonth.setMonth(nextMonth.getMonth() + 1)

    const event1 = await prisma.event.create({
        data: {
            title: 'Sabbath Divine Service',
            description: 'Weekly Sabbath worship service with sermon by Pastor Mugisha',
            eventDate: nextSabbath,
            startTime: '09:30',
            endTime: '12:30',
            location: 'Main Sanctuary',
            eventType: 'SERVICE',
            status: 'SCHEDULED',
        },
    })

    const event2 = await prisma.event.create({
        data: {
            title: 'Midweek Prayer Meeting',
            description: 'Wednesday evening prayer and Bible study',
            eventDate: tomorrow,
            startTime: '18:30',
            endTime: '20:00',
            location: 'Church Hall',
            eventType: 'SERVICE',
            status: 'SCHEDULED',
        },
    })

    const event3 = await prisma.event.create({
        data: {
            title: 'Church Board Meeting',
            description: 'Monthly church board meeting to discuss church affairs',
            eventDate: nextWeek,
            startTime: '17:00',
            endTime: '19:00',
            location: 'Pastor\'s Office',
            eventType: 'MEETING',
            status: 'SCHEDULED',
        },
    })

    const event4 = await prisma.event.create({
        data: {
            title: 'AY Programme',
            description: 'Adventist Youth Sabbath afternoon programme and activities',
            eventDate: nextSabbath,
            startTime: '15:00',
            endTime: '17:30',
            location: 'Youth Hall',
            eventType: 'FELLOWSHIP',
            status: 'SCHEDULED',
        },
    })

    const event5 = await prisma.event.create({
        data: {
            title: 'Community Outreach - Nakawa',
            description: 'Health outreach and community service in Nakawa Division',
            eventDate: nextMonth,
            startTime: '08:00',
            endTime: '14:00',
            location: 'Nakawa Market Area',
            eventType: 'OUTREACH',
            status: 'SCHEDULED',
        },
    })

    const event6 = await prisma.event.create({
        data: {
            title: 'Women\'s Ministry Fellowship',
            description: 'Monthly women\'s ministry gathering and fellowship',
            eventDate: nextWeek,
            startTime: '14:00',
            endTime: '17:00',
            location: 'Church Hall',
            eventType: 'FELLOWSHIP',
            status: 'SCHEDULED',
        },
    })

    const event7 = await prisma.event.create({
        data: {
            title: 'Camp Meeting - Lira',
            description: 'Annual Uganda Union Conference Camp Meeting in Lira',
            eventDate: nextMonth,
            startTime: '08:00',
            endTime: '18:00',
            location: 'Lira SDA Church Grounds',
            eventType: 'SERVICE',
            status: 'SCHEDULED',
        },
    })

    console.log({ event1, event2, event3, event4, event5, event6, event7 })

    // Seed Departments
    const deacons = await prisma.department.create({
        data: {
            name: 'Deacons',
            description: 'Responsible for assisting with church services, offerings collection, and member welfare',
        },
    })

    const deaconesses = await prisma.department.create({
        data: {
            name: 'Deaconesses',
            description: 'Responsible for communion preparation, hospitality, and assisting women members',
        },
    })

    const youthMinistry = await prisma.department.create({
        data: {
            name: 'Adventist Youth (AY)',
            description: 'Adventist Youth programmes, Pathfinders, and youth activities',
        },
    })

    const sabbathSchool = await prisma.department.create({
        data: {
            name: 'Sabbath School',
            description: 'Bible study programmes for all age groups including Cradle Roll, Kindergarten, Primary, Junior, and Adult classes',
        },
    })

    const womensMinistry = await prisma.department.create({
        data: {
            name: 'Women\'s Ministry',
            description: 'Ministry dedicated to spiritual growth and fellowship for women',
        },
    })

    const mensMinistry = await prisma.department.create({
        data: {
            name: 'Men\'s Ministry',
            description: 'Ministry dedicated to spiritual growth and fellowship for men',
        },
    })

    const healthMinistry = await prisma.department.create({
        data: {
            name: 'Health Ministry',
            description: 'Promoting health and wellness through NEWSTART principles',
        },
    })

    const musicMinistry = await prisma.department.create({
        data: {
            name: 'Music Ministry',
            description: 'Church choir, praise team, and musical instruments coordination',
        },
    })

    // Create terms for departments (current year and previous year)
    const currentYear = new Date().getFullYear()
    const previousYear = currentYear - 1

    // Deacons terms
    const deaconsTerm2025 = await prisma.departmentTerm.create({
        data: {
            departmentId: deacons.id,
            name: `${currentYear}`,
            year: currentYear,
            isCurrent: true,
        },
    })

    const deaconsTerm2024 = await prisma.departmentTerm.create({
        data: {
            departmentId: deacons.id,
            name: `${previousYear}`,
            year: previousYear,
            isCurrent: false,
        },
    })

    // Sabbath School terms
    const ssTerm2025 = await prisma.departmentTerm.create({
        data: {
            departmentId: sabbathSchool.id,
            name: `${currentYear}`,
            year: currentYear,
            isCurrent: true,
        },
    })

    const ssTerm2024 = await prisma.departmentTerm.create({
        data: {
            departmentId: sabbathSchool.id,
            name: `${previousYear}`,
            year: previousYear,
            isCurrent: false,
        },
    })

    // Deaconesses term
    const deaconessesTerm = await prisma.departmentTerm.create({
        data: {
            departmentId: deaconesses.id,
            name: `${currentYear}`,
            year: currentYear,
            isCurrent: true,
        },
    })

    // Youth Ministry term
    const ayTerm = await prisma.departmentTerm.create({
        data: {
            departmentId: youthMinistry.id,
            name: `${currentYear}`,
            year: currentYear,
            isCurrent: true,
        },
    })

    // Women's Ministry term
    const womenTerm = await prisma.departmentTerm.create({
        data: {
            departmentId: womensMinistry.id,
            name: `${currentYear}`,
            year: currentYear,
            isCurrent: true,
        },
    })

    // Music Ministry term
    const musicTerm = await prisma.departmentTerm.create({
        data: {
            departmentId: musicMinistry.id,
            name: `${currentYear}`,
            year: currentYear,
            isCurrent: true,
        },
    })

    // Add members to department terms
    // Deacons - current year
    await prisma.departmentMember.create({
        data: {
            termId: deaconsTerm2025.id,
            memberId: member1.id,
            role: 'HEAD',
        },
    })

    await prisma.departmentMember.create({
        data: {
            termId: deaconsTerm2025.id,
            memberId: member5.id,
            role: 'MEMBER',
        },
    })

    // Sabbath School - current year
    await prisma.departmentMember.create({
        data: {
            termId: ssTerm2025.id,
            memberId: member2.id,
            role: 'HEAD',
        },
    })

    await prisma.departmentMember.create({
        data: {
            termId: ssTerm2025.id,
            memberId: member1.id,
            role: 'MEMBER',
        },
    })

    await prisma.departmentMember.create({
        data: {
            termId: ssTerm2025.id,
            memberId: member8.id,
            role: 'MEMBER',
        },
    })

    // Deaconesses - current year
    await prisma.departmentMember.create({
        data: {
            termId: deaconessesTerm.id,
            memberId: member4.id,
            role: 'HEAD',
        },
    })

    await prisma.departmentMember.create({
        data: {
            termId: deaconessesTerm.id,
            memberId: member6.id,
            role: 'MEMBER',
        },
    })

    // AY - current year
    await prisma.departmentMember.create({
        data: {
            termId: ayTerm.id,
            memberId: member5.id,
            role: 'HEAD',
        },
    })

    await prisma.departmentMember.create({
        data: {
            termId: ayTerm.id,
            memberId: member8.id,
            role: 'MEMBER',
        },
    })

    // Women's Ministry
    await prisma.departmentMember.create({
        data: {
            termId: womenTerm.id,
            memberId: member6.id,
            role: 'HEAD',
        },
    })

    await prisma.departmentMember.create({
        data: {
            termId: womenTerm.id,
            memberId: member4.id,
            role: 'MEMBER',
        },
    })

    await prisma.departmentMember.create({
        data: {
            termId: womenTerm.id,
            memberId: member2.id,
            role: 'MEMBER',
        },
    })

    // Music Ministry
    await prisma.departmentMember.create({
        data: {
            termId: musicTerm.id,
            memberId: member8.id,
            role: 'HEAD',
        },
    })

    await prisma.departmentMember.create({
        data: {
            termId: musicTerm.id,
            memberId: member2.id,
            role: 'MEMBER',
        },
    })

    // Previous year assignments (historical data)
    await prisma.departmentMember.create({
        data: {
            termId: deaconsTerm2024.id,
            memberId: member5.id,
            role: 'HEAD',
        },
    })

    await prisma.departmentMember.create({
        data: {
            termId: ssTerm2024.id,
            memberId: member1.id,
            role: 'HEAD',
        },
    })

    await prisma.departmentMember.create({
        data: {
            termId: ssTerm2024.id,
            memberId: member4.id,
            role: 'MEMBER',
        },
    })

    console.log({ deacons, deaconesses, youthMinistry, sabbathSchool, womensMinistry, mensMinistry, healthMinistry, musicMinistry })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
