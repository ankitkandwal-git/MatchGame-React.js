
import './index.css'

const OptionItem  = props =>{
    const {optionItemDetails, updateActiveTab, isActive} = props 
    const {displayText, tabId} = optionItemDetails
    
    const onClickTab = () => {
        updateActiveTab(tabId)
    }
    
    return(
        <li className="option-item">
            <button 
                className={isActive ? "option-button active" : "option-button"} 
                type="button"
                onClick={onClickTab}
            >
                {displayText}
            </button>
        </li>
    )
}

export default OptionItem