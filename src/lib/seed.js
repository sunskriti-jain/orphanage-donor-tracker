import { makeId } from './id';
import { isoDaysAgo } from './dates';

export function buildSeedDonors() {
  const raw = [
    {
      name: 'Sarah Whitfield',
      email: 'sarah.whitfield@email.com',
      phone: '+1 415 555 0142',
      country: 'United States',
      notes: 'Met at the Tumaini fundraiser dinner in 2024. Loves photo updates of the younger children.',
    },
    {
      name: 'James & Linda Carter',
      email: 'carterfamily@email.com',
      phone: '+44 20 7946 0958',
      country: 'United Kingdom',
      notes: 'Sponsors school fees for Neema and Baraka. Prefers a short email once a month.',
    },
    {
      name: 'Hans Müller',
      email: 'hans.mueller@email.de',
      phone: '+49 30 5550 1287',
      country: 'Germany',
      notes: 'Retired engineer, gives quarterly. Very interested in the new water well project.',
    },
    {
      name: 'Amina Rashid',
      email: 'amina.rashid@email.co.tz',
      phone: '+255 754 112 233',
      country: 'Tanzania',
      notes: 'Local business owner in Arusha, drops off supplies in person sometimes.',
    },
    {
      name: 'Grace & Peter Okonkwo',
      email: 'okonkwofamily@email.com',
      phone: '+1 647 555 0199',
      country: 'Canada',
      notes: 'Longtime supporters since 2021. Their church group also does an annual drive for us.',
    },
    {
      name: 'Yuki Tanaka',
      email: 'yuki.tanaka@email.jp',
      phone: '+81 90 1234 5678',
      country: 'Japan',
      notes: 'Found us through Instagram. First gift was last year, has given every month since.',
    },
    {
      name: 'Emma Johansson',
      email: 'emma.johansson@email.se',
      phone: '+46 70 555 1122',
      country: 'Sweden',
      notes: 'Visited the home in person in 2023 as a volunteer. Very engaged donor, asks great questions.',
    },
    {
      name: 'David & Priya Anand',
      email: 'anand.family@email.com',
      phone: '+61 4 5566 7788',
      country: 'Australia',
      notes: 'Give an annual gift around the holidays in honor of their daughter\'s birthday.',
    },
  ];

  return raw.map((d, i) => ({
    id: makeId(),
    createdAt: isoDaysAgo(420 - i * 20),
    ...d,
  }));
}

export function buildSeedDonations(donors) {
  const byName = Object.fromEntries(donors.map((d) => [d.name, d.id]));

  const raw = [
    { donor: 'Sarah Whitfield', amount: 150, daysAgo: 2, notes: 'Monthly sponsorship gift' },
    { donor: 'James & Linda Carter', amount: 400, daysAgo: 5, notes: 'Term school fees for Neema & Baraka' },
    { donor: 'Amina Rashid', amount: 80, daysAgo: 6, notes: 'Dropped off with a box of maize flour' },
    { donor: 'Yuki Tanaka', amount: 60, daysAgo: 9, notes: 'Monthly sponsorship gift' },
    { donor: 'Grace & Peter Okonkwo', amount: 500, daysAgo: 12, notes: 'Church group annual drive contribution' },
    { donor: 'Emma Johansson', amount: 120, daysAgo: 18, notes: '' },
    { donor: 'Hans Müller', amount: 600, daysAgo: 25, notes: 'Quarterly gift, earmarked for the water well fund' },
    { donor: 'Sarah Whitfield', amount: 150, daysAgo: 33, notes: 'Monthly sponsorship gift' },
    { donor: 'David & Priya Anand', amount: 1000, daysAgo: 40, notes: 'Annual gift in honor of their daughter\'s birthday' },
    { donor: 'Yuki Tanaka', amount: 60, daysAgo: 40, notes: 'Monthly sponsorship gift' },
    { donor: 'James & Linda Carter', amount: 400, daysAgo: 65, notes: 'Term school fees for Neema & Baraka' },
    { donor: 'Emma Johansson', amount: 120, daysAgo: 70, notes: '' },
    { donor: 'Sarah Whitfield', amount: 150, daysAgo: 63, notes: 'Monthly sponsorship gift' },
    { donor: 'Amina Rashid', amount: 100, daysAgo: 80, notes: 'Cash gift for the clinic' },
    { donor: 'Grace & Peter Okonkwo', amount: 250, daysAgo: 95, notes: 'Christmas gift' },
    { donor: 'Yuki Tanaka', amount: 60, daysAgo: 70, notes: 'Monthly sponsorship gift' },
    { donor: 'Hans Müller', amount: 600, daysAgo: 115, notes: 'Quarterly gift' },
  ];

  return raw.map((r) => ({
    id: makeId(),
    donorId: byName[r.donor],
    amount: r.amount,
    date: isoDaysAgo(r.daysAgo),
    notes: r.notes,
  }));
}

export function buildSeedUpdates() {
  const raw = [
    {
      category: 'general',
      title: 'New swing set is a huge hit!',
      body: 'The children spent the whole afternoon in the yard trying out the new swing set that was donated last month. Even the older kids joined in to help the little ones. Lots of laughter today!',
      author: 'Mama Grace',
      daysAgo: 0,
    },
    {
      category: 'meals',
      title: 'Fresh vegetables from the garden',
      body: 'We harvested our first batch of spinach and tomatoes from the kitchen garden this week. It made a great addition to dinner, and the kids were proud to eat food they helped grow themselves.',
      author: 'Mama Grace',
      daysAgo: 1,
    },
    {
      category: 'health',
      title: 'Routine check-ups completed',
      body: 'Nurse Amina finished routine health check-ups for all 24 children this week. Everyone is healthy and growing well. Two children received follow-up vitamins for mild anemia.',
      author: 'Nurse Amina',
      daysAgo: 3,
    },
    {
      category: 'education',
      title: 'Form 2 exam results are in',
      body: 'Our Form 2 students did wonderfully on their term exams, with the class average up from last term. Baraka placed first in mathematics! We are so proud of their hard work.',
      author: 'Mwalimu Joseph',
      daysAgo: 4,
    },
    {
      category: 'general',
      title: 'Weekend football tournament',
      body: 'The children organized a small football tournament with a neighboring school on Saturday. It ended in a friendly draw, and everyone came home tired and happy.',
      author: 'Baba Elias',
      daysAgo: 6,
    },
    {
      category: 'meals',
      title: 'New water filter installed in the kitchen',
      body: 'Thanks to recent donations, we installed a proper water filtration system in the kitchen. This means safer drinking water for cooking and for the children directly.',
      author: 'Baba Elias',
      daysAgo: 8,
    },
    {
      category: 'education',
      title: 'Library corner opened',
      body: 'We set up a small reading corner in the common room with the books donated by the Carter family. The younger children especially love story time before bed now.',
      author: 'Mwalimu Joseph',
      daysAgo: 11,
    },
    {
      category: 'health',
      title: 'Malaria prevention drive',
      body: 'All beds now have fresh mosquito nets ahead of the rainy season. Nurse Amina also gave the children a short lesson on staying safe from malaria.',
      author: 'Nurse Amina',
      daysAgo: 14,
    },
    {
      category: 'general',
      title: 'Volunteer visit from Sweden',
      body: 'Emma, one of our longtime supporters, visited us for a week and helped repaint the classroom walls with the children. They picked bright, cheerful colors!',
      author: 'Mama Grace',
      daysAgo: 20,
    },
    {
      category: 'meals',
      title: 'Chicken coop update',
      body: 'Our small flock of chickens is now laying enough eggs to give each child an egg twice a week. A small but meaningful boost to everyone\'s diet.',
      author: 'Baba Elias',
      daysAgo: 24,
    },
    {
      category: 'education',
      title: 'New school uniforms distributed',
      body: 'Thanks to generous donations, every child received a new school uniform this term. Several of the older kids said it made them feel proud walking into class.',
      author: 'Mwalimu Joseph',
      daysAgo: 28,
    },
    {
      category: 'health',
      title: 'Dental clinic visit',
      body: 'A visiting dental team from the regional hospital checked every child\'s teeth and provided cleanings. Only minor cavities found, and follow-up care has been scheduled.',
      author: 'Nurse Amina',
      daysAgo: 34,
    },
  ];

  return raw.map((r) => ({
    id: makeId(),
    date: isoDaysAgo(r.daysAgo),
    category: r.category,
    title: r.title,
    body: r.body,
    author: r.author,
  }));
}
