import Image from "next/image";
import watch1 from '@/public/Smart/Samsung/1.png';
import watch2 from '@/public/Smart/Samsung/2.png';
import watch3 from '@/public/Smart/Samsung/3.png';
import watch4 from '@/public/Smart/Samsung/4.png';
import watch5 from '@/public/Smart/Apple/1.png';
import watch6 from '@/public/Smart/Apple/2.png';
import watch7 from '@/public/Smart/Apple/3.png';

import '@/assets/styles/main.scss'
export default function Smart() {

    const  watches = [
        { id: 1, img: watch1, title: 'Galaxy Watch Ultra', price: '250.00' },
        { id: 2, img: watch2, title: 'Galaxy Watch8 Classic', price: '250.00' },
        { id: 3, img: watch3, title: 'Galaxy Watch8', price: '150.00' },
        { id: 4, img: watch4, title: 'Galaxy Watch7', price: '1000.00' },
        { id: 5, img: watch5, title: 'Apple Watch Series 11', price: '399.00' },
        { id: 6, img: watch6, title: 'Apple Watch SE 3', price: '249.00' },
        { id: 7, img: watch7, title: 'Apple Watch Ultra 3', price: '799.00' },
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