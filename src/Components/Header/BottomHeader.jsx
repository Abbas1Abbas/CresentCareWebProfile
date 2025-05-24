import Link from "next/link"
import { bottomHeaderLink } from "./HeaderData"
import { useEffect, useRef, useState } from "react"
import Image from "next/image";

const BottomHeader = () => {
    
    const [currentId, setCurrentId] = useState(null);
    const bottomHeaderRef = useRef(null);

    useEffect(()=>{
        const handleClickOutside = (e) => {
            if (bottomHeaderRef.current && !bottomHeaderRef.current.contains(e.target)) setCurrentId(null);
        };

        document.addEventListener('mouseout', handleClickOutside);
        return () => document.removeEventListener('mouseout', handleClickOutside);
    },[]);


    const currentItem = bottomHeaderLink.find(item => item.id === currentId);

    return (
        <div ref={bottomHeaderRef}>
            <div className="bottomHeaderMain">
                {bottomHeaderLink.map(({ link, tabTitle, id }) => ( <Link onMouseOver={() => setCurrentId(id)} href={link} key={id}>{tabTitle}</Link> ))}
            </div>

            {currentItem?.subCategory && (
                <div className="mainBottomOverLayWrapper">
                    <div className="mainOverLayBottom">
                        <div>
                            {currentItem.subCategory.map(({ subTitle, subLink }, idx) => (
                                <Link key={idx} href={subLink}>{subTitle}</Link>
                            ))}
                        </div>
                        <div>
                            {currentItem.categoryImages.map(({link, image, text})=>{
                                return (
                                    <Link href={link} key={text}>
                                        <Image src={image} alt={text} width={3000} height={2000}  />
                                        <div>{text}</div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BottomHeader;