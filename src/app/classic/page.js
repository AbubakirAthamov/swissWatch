import Image from "next/image";
import watch1 from '@/public/classic/1.png';
import watch2 from '@/public/classic/2.png';
import watch4 from '@/public/classic/4.jpg';
import watch5 from '@/public/classic/5.jpg';
import watch6 from '@/public/classic/6.jpg';
import watch7 from '@/public/classic/7.jpg';
import watch8 from '@/public/classic/8.jpg';
import watch9 from '@/public/classic/9.jpg';
import watch10 from '@/public/classic/10.jpg';
import watch11 from '@/public/classic/11.jpg';
import watch12 from '@/public/classic/12.jpg';
import watch13 from '@/public/classic/13.jpg';
import watch14 from '@/public/classic/14.jpg';
import cart from '@/public/classic/icons8-shopping-cart-48.svg';
import '@/assets/styles/main.scss'
export default function Classic() {

const  watches = [
    { id: 1, img: watch1, title: 'Swiss Military Chrono', price: '1 500 000' },
    { id: 2, img: watch2, title: 'Omega Seamaster', price: '1 600 000' },
    { id: 4, img: watch4, title: 'Tag Heuer Carrera', price: '1 700 000' },
    { id: 5, img: watch5, title: 'Breitling Navitimer', price: '2 000 000' },
    { id: 6, img: watch6, title: 'Panerai Luminor', price: '2 100 000' },
    { id: 7, img: watch7, title: 'Hublot Big Bang', price: '2 200 000' },
    { id: 8, img: watch8, title: 'IWC Pilot Chronograph', price: '2 300 000' },
    { id: 9, img: watch9, title: 'Cartier Ballon Bleu', price: '2 400 000' },
    { id: 10, img: watch10, title: 'Longines Master Collection', price: '2 500 000' },
    { id: 11, img: watch11, title: 'Chopard Mille Miglia', price: '2 600 000' },
    { id: 12, img: watch12, title: 'Jaeger-LeCoultre Reverso', price: '2 700 000' },
    { id: 13, img: watch13, title: 'Bell & Ross BR 03', price: '2 800 000' },
    { id: 14, img: watch14, title: 'Seiko Presage', price: '2 900 000' },
]
    return (
        <div className="container">

               <div className="classic__items">
                   {watches.map(item => (
                       <div key={item.id} className="classic__items-item">
                           <Image src={item.img} alt={item.title} className="classic__items-item-img" />
                           <h1 className="classic__items-item-title">{item.title}</h1>
                           <p className="classic__items-item-price">{item.price} UZS</p>
                           <button className="classic__items-item-btn">Add to Cart </button>
                       </div>
                   ))}
               </div>
        </div>
    )
}