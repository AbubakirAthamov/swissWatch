import Image from "next/image";
import men from '@/assets/img/Tis-Digital-PRC100Solar-Watches-Him-Mobile.jpg'
import women from '@/assets/img/Tis-Digital-SRV-Watches-Her-Mobile.jpg'
import Link from "next/link";

export default function Main() {
    return (
        <main className="main">
            <section className="main__section">
                <div className="container">
                    <div className="main__section-item">
                        <h1 className="main__section-title">Rolex</h1>
                        <p className="main__section-text">A witness to some of History’s most pivotal moments</p>
                        <Link href="/rolex" className="main__section-link link">Discover more</Link>
                    </div>
                </div>
            </section>
            <section className="main__men">
                <div className="main__men-item">
                    <h1 className="main__men-item-title">Men&#39;s watches</h1>
                    <Link href="/classic" className="main__men-item-link"> Discover </Link>
                </div>
                <div className="main__men-item women">
                    <h1 className="main__men-item-title">Women&#39;s watches</h1>
                    <a href="#" className="main__men-item-link">Soon</a>
                </div>
            </section>
           <div className="container">
               <h1 className="main-news">Latest News</h1>
               <hr/>
               <section className="main__news">
                   <div className="main__news-item">
                       <div className="main__news-item-info">
                           <h1 className="main__news-item-title">HAIQIN Men&#39;s Luxury Mechanical Watches.</h1>
                           <p className="main__news-item-text">Waterproof dual tourbillon watches for men — buy the product online with free shipping worldwide!</p>
                       </div>
                       <p className="main__news-item-time">25.12.2025 | 19:30</p>

                   </div>

                   <div className="main__news-item news">
                       <div className="main__news-item-info">
                           <h1 className="main__news-item-title">How to Choose Your First Japanese Watch – Expert Tips.</h1>
                           <p className="main__news-item-text">When considering which Japanese watch to purchase, it is important to keep the following figures in mind: there are about 2800 companies in Japan that are somehow related to the watch industry...</p>
                       </div>
                       <p className="main__news-item-time">19.12.2025 | 17:30</p>

                   </div>
               </section>
           </div>
        </main>
    )
}