import { Member } from './types';

export const MOCK_MEMBERS: Member[] = [
    {
        id: 'm1',
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@example.com',
        status: 'ACTIVE',
        joinedDate: '2020-01-15',
        baptismDate: '2020-01-15',
        professionOfFaith: false,
        phone: '+1 555-0101'
    },
    {
        id: 'm2',
        firstName: 'Sarah',
        lastName: 'Connor',
        email: 'sarah@example.com',
        status: 'ACTIVE',
        joinedDate: '2021-03-10',
        professionOfFaith: true,
        phone: '+1 555-0102'
    },
    {
        id: 'm3',
        firstName: 'Michael',
        lastName: 'Pearce',
        status: 'TRANSFERRED_OUT',
        joinedDate: '2019-05-20',
        professionOfFaith: false,
    },
];
