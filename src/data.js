import appleImg from './images/Apple MaCbook Pro 16.jpg'
import dellImg from './images/Dell Inspiron 15.jpg'
import hpImg from './images/HP laptop.jpg'
import samsungImg from './images/Samsung Galaxy Book3.jpg'

export const laptops = [
  {
    id: 1,
    brand: 'Apple',
    model: 'MacBook Pro 16',
    price: '$2499',
    image: appleImg,
    desc: 'Supercharged by M2 Pro. The ultimate pro laptop.',
  },
  {
    id: 2,
    brand: 'Dell',
    model: 'Dell XPS 13',
    price: '$999',
    image: dellImg,
    desc: 'Compact, powerful, and features a stunning display.',
  },
  {
    id: 3,
    brand: 'HP',
    model: 'HP Spectre x360',
    price: '$1299',
    image: hpImg,
    desc: 'Flexible design with powerful performance for creators.',
  },
  {
    id: 4,
    brand: 'Samsung',
    model: 'Samsung Galaxy Book3',
    price: '$1199',
    image: samsungImg,
    desc: 'Sleek performance with vivid display and long battery life.',
  },
]
