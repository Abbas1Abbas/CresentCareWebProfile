import './FAQ.css'
import FAQHandler from './FAQHandler'

const FAQ = () => {
    return (
        <div className='faqSection'>
            <div className='faqSubHdg'>FAQ</div>
            <div className='faqHdg'>
                <h2>Have Questions?</h2>
                <h3>We’ve Got Answers</h3>
            </div>
            <div className='faqParagraph'>
                <h1>Everything you need to know about <span>crescent care</span></h1>
                <div>& how it can affect your healthcare</div>
            </div>
            <FAQHandler />
        </div>
    )
}

export default FAQ