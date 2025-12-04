import Image from "next/image";
import watch1 from '@/public/Rolex/1.png';
import watch2 from '@/public/Rolex/2.png';
import watch3 from '@/public/Rolex/3.png';
import watch4 from '@/public/Rolex/4.png';
import watch5 from '@/public/Rolex/5.png';
import watch6 from '@/public/Rolex/6.png';
import watch7 from '@/public/Rolex/7.png';
import watch8 from '@/public/Rolex/8.png';
import watch9 from '@/public/Rolex/9.png';
import watch10 from '@/public/Rolex/10.png';
import watch11 from '@/public/Rolex/11.png';
import watch12 from '@/public/Rolex/12.png';
import watch13 from '@/public/Rolex/13.png';
import watch14 from '@/public/Rolex/14.png';
import watch15 from '@/public/Rolex/15.png';
import watch16 from '@/public/Rolex/16.png';
import watch17 from '@/public/Rolex/17.png';
import watch18 from '@/public/Rolex/18.png';


import '@/assets/styles/main.scss'
export default function Smart() {

    const  watches = [
        { id: 1, img: watch1, title: 'Rolex Submariner', price: '9,500.00' },
        { id: 2, img: watch2, title: 'Rolex Daytona', price: '13,300.00' },
        { id: 3, img: watch3, title: 'Rolex Datejust 36', price: '7,500.00' },
        { id: 4, img: watch4, title: 'Rolex GMT-Master II', price: '10,500.00' },
        { id: 5, img: watch5, title: 'Rolex Explorer', price: '8,500.00' },
        { id: 6, img: watch6, title: 'Rolex Yacht-Master', price: '12,000.00' },
        { id: 7, img: watch7, title: 'Rolex Oyster Perpetual', price: '5,800.00' },
        { id: 8, img: watch8, title: 'Rolex Milgauss', price: '8,200.00' },
        { id: 9, img: watch9, title: 'Rolex Sea-Dweller', price: '11,500.00' },
        { id: 10, img: watch10, title: 'Rolex Day-Date', price: '15,000.00' },
        { id: 11, img: watch11, title: 'Rolex Sky-Dweller', price: '14,000.00' },
        { id: 12, img: watch12, title: 'Rolex Air-King', price: '6,300.00' },
        { id: 13, img: watch13, title: 'Rolex Pearlmaster', price: '25,000.00' },
        { id: 14, img: watch14, title: 'Rolex Cellini', price: '9,000.00' },
        { id: 15, img: watch15, title: 'Rolex Deepsea', price: '12,900.00' },
        { id: 16, img: watch16, title: 'Rolex Datejust 41', price: '8,600.00' },
        { id: 17, img: watch17, title: 'Rolex Cosmograph Daytona', price: '13,900.00' },
        { id: 18, img: watch18, title: 'Rolex Submariner Date', price: '10,800.00' },
    ]
    return (
        <div className="container">

            <div className="classic__items">
                {watches.map(item => (
                    <div key={item.id} className="classic__items-item">
                        <Image src={item.img} alt={item.title} className="classic__items-item-img rolex-img" />
                        <h1 className="classic__items-item-title">{item.title}</h1>
                        <p className="classic__items-item-price">{item.price} UZS</p>
                        <button className="classic__items-item-btn">Add to Cart </button>
                    </div>
                ))}
            </div>
        </div>
    )
}