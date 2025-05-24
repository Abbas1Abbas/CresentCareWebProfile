import { CallToActionGrid } from './CallToActionData'
import FormHandler from './FormHandler'
import './CallToAction.css'

const CallToAction = () => {
    return (
        <div className="ctaMainWrapper">
            <div className='ctaDivMain'>
                <div className='ctaDiv'>
                    <div>
                        <div className='hdgDivCta'>Join Thousands of Users Streamlining Their Healthcare</div>
                        <div className='paraghDivCta'>From medicines to medical claims — manage it all from one smart app.</div>
                    </div>
                    <div className='mainGridCta'>
                        {CallToActionGrid.map((CallToActionGridData, keyIdx)=>{
                            return (
                                <div key={keyIdx}>
                                    <div className='mainGridVal'>{CallToActionGridData.val}</div>
                                    <div className='mainGridDesc'>{CallToActionGridData.data}</div>
                                </div>
                            )
                        })}
                    </div>
                </div>
                <div>
                    <FormHandler />
                </div>
            </div>
        </div>
    )
}

export default CallToAction