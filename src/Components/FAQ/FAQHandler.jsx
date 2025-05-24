"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqDetail } from "./FaqDetail";

const FAQHandler = () => {

    const [currentOpen, setCurrentOpen] = useState(null);

    return (
        <div className="faqItemsContainer">
            {faqDetail.map((faqItem)=>{
                return (
                    <div onClick={()=>setCurrentOpen((prev)=>prev===faqItem.id?null:faqItem.id)} key={faqItem.id} className={`${currentOpen===faqItem.id ? "activeFaq" : "faqItem"}`}>
                        <div className="faqItemHeader">
                            <div className="faqItemQuestion">{faqItem.question}</div>
                            <div className="faqIcon">{currentOpen===faqItem.id?<Plus />:<Minus />}</div>
                        </div>
                        {currentOpen === faqItem.id && <div className="faqItemAnswer">
                            {faqItem.answer}
                        </div>}
                    </div>
                )})}
        </div>
    )
}

export default FAQHandler