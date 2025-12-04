import Image from "next/image";
import watch1 from '@/assets/img/HP_GWatch8Classic-DM.png'
import watch2 from '@/assets/img/5.watchs.jpg'
import watch3 from '@/assets/img/6327284e-bfbc-4924-897b-30d9d1ec4529_T158-407-22-031-00_Shadow.png'
import Link from "next/link";
export default function NavContent()  {
    return (
        <div className="container">
            <div className="nav__content">
                <div className="nav__content-items">
                    <Image src={watch1} alt="" className="nav__content-img" />
                    <div className="nav__content-info">
                        <h1 className="nav__content-info-title">Smart Watches</h1>
                        <Link href="/smart-watches" className="nav__content-info-link"> Discover </Link>
                    </div>
                </div>
                <div className="nav__content-items">
                    <Image src={watch2} alt="" className="nav__content-img" />
                    <div className="nav__content-info">
                        <h1 className="nav__content-info-title">Classic Watches</h1>
                        <Link href="/classic" className="nav__content-info-link"> Discover </Link>
                    </div>
                </div>
                <div className="nav__content-items item">
                    <Image src={watch3} alt="" className="nav__content-img" />
                    <div className="nav__content-info">
                        <h1 className="nav__content-info-title">Tissot for men</h1>
                        <Link href="/tissot" className="nav__content-info-link"> Discover </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}