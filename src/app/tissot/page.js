import Image from "next/image";
import watch1 from '@/public/Tissot/1.png';
import watch2 from '@/public/Tissot/2.png';
import watch3 from '@/public/Tissot/3.png';
import watch4 from '@/public/Tissot/4.png';
import watch5 from '@/public/Tissot/5.png';
import watch6 from '@/public/Tissot/6.png';
import watch7 from '@/public/Tissot/7.png';
import watch8 from '@/public/Tissot/8.png';
import watch9 from '@/public/Tissot/9.png';
import watch10 from '@/public/Tissot/10.png';
import watch11 from '@/public/Tissot/11.png';
import watch12 from '@/public/Tissot/12.png';
import watch13 from '@/public/Tissot/13.png';
import watch14 from '@/public/Tissot/14.png';
import watch15 from '@/public/Tissot/15.png';
import watch16 from '@/public/Tissot/16.png';
import watch17 from '@/public/Tissot/17.png';

import '@/assets/styles/main.scss'
export default function Tissot() {

    const  watches = [
        { id: 1, img: watch1, title: 'Tissot PRX 35mm', price: '775.00' },
        { id: 2, img: watch2, title: 'Tissot Seastar 1000', price: '850.00' },
        { id: 3, img: watch3, title: 'Tissot Gentleman', price: '800.00' },
        { id: 4, img: watch4, title: 'Tissot V8 Chronograph', price: '950.00' },
        { id: 5, img: watch5, title: 'Tissot T-Race', price: '720.00' },
        { id: 6, img: watch6, title: 'Tissot Heritage 1965', price: '900.00' },
        { id: 7, img: watch7, title: 'Tissot Chemin des Tourelles', price: '1,050.00' },
        { id: 8, img: watch8, title: 'Tissot Supersport Chrono', price: '975.00' },
        { id: 9, img: watch9, title: 'Tissot Everytime', price: '650.00' },
        { id: 10, img: watch10, title: 'Tissot Dream', price: '710.00' },
        { id: 11, img: watch11, title: 'Tissot PRS 516', price: '825.00' },
        { id: 12, img: watch12, title: 'Tissot Tradition', price: '620.00' },
        { id: 13, img: watch13, title: 'Tissot Flair', price: '670.00' },
        { id: 14, img: watch14, title: 'Tissot Ballade', price: '1,100.00' },
        { id: 15, img: watch15, title: 'Tissot High-T', price: '935.00' },
        { id: 16, img: watch16, title: 'Tissot Quickster', price: '780.00' },
        { id: 17, img: watch17, title: 'Tissot Smart Touch', price: '1,200.00' },
    ]
    return (
        <div className="container">

            <div className="classic__items">
                {watches.map(item => (
                    <div key={item.id} className="classic__items-item">
                        <Image src={item.img} alt={item.title} className="classic__items-item-img" />
                        <h1 className="classic__items-item-title">{item.title}</h1>
                        <p className="classic__items-item-price">${item.price}</p>
                        <button className="classic__items-item-btn">Add to Cart </button>
                    </div>
                ))}
            </div>
        </div>
    )
}