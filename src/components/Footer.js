import Image from "next/image";
import icon from "@/assets/img/Vector1.svg";
import icon1 from "@/assets/img/Vector7.svg";
import icon2 from "@/assets/img/Vector3.svg";
import Link from "next/link";

export default function Footer() {
    return (
       <>
           <hr/>
           <footer className="footer">
               <div className="container">
                   <div className="footer__items">
                       <div className="footer__item">
                           <Link href='/' className="footer__item-logo">SwissWatch</Link>
                           <ul className="footer__item-list">
                               <li><Link href='/classic' className="footer__item-link">Classic</Link></li>
                               <li><Link href="/tissot" className="footer__item-link">Tissot</Link></li>
                               <li><Link href="/rolex" className="footer__item-link">Rolex</Link></li>
                               <li><Link href="/smart-watches" className="footer__item-link">Smart Watches</Link></li>

                           </ul>
                       </div>
                       <div className="footer__item">
                           <h1 className="footer__item-title">Products</h1>
                           <ul className="footer__item-list">
                               <li><Link href='/rolex' className="footer__item-link">MEN</Link></li>
                               <li><Link href="/classic" className="footer__item-link">BestSellers</Link></li>
                           </ul>
                       </div>
                       <div className="footer__item">
                           <h1 className="footer__item-title">Contacts</h1>
                           <div className="footer__item-info">
                               <p className="footer__item-info-loc">K-Lab</p>
                               <p className="footer__item-info-email">Logo@exapmle.com</p>
                           </div>
                           <div className="footer__item-social">
                               <h1 className="footer__item-social-title">Social Contacts</h1>
                               <div className="footer__item-networks">
                                   <Image src={icon} alt="icon"/>
                                   <Image src={icon1} alt="icon"/>
                                   <Image src={icon2} alt="icon"/>
                               </div>
                           </div>
                       </div>
                   </div>
               </div>
           </footer>
       </>
    )
}