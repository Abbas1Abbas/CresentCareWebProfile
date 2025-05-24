"use client";

import { useState } from "react";
import { solutionsData } from "./SolutionsData"
import {ChevronRight} from 'lucide-react'

const SolutionAccordion = () => {
    const [currentVal, setCurrentVal] = useState(null);

    return (
        <div className='accordionDiv'>
            {solutionsData.map((solution, index) => {
                return (
                    <div onClick={()=>setCurrentVal((prev)=>prev===solution.id?null:solution.id)} className={`${currentVal===solution.id ? "activeSolutionCard" : ""} solutionCard`} key={index}>
                        <div className='solutionQuestionDiv'>
                            <h4>{solution.title}</h4>
                            <span><ChevronRight /></span>
                        </div>
                        {currentVal===solution.id && <p className="solAns">{solution.description}</p>}
                    </div>
                )
            })}
        </div>
    )
}

export default SolutionAccordion