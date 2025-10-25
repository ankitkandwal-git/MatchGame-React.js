
import './index.css'

const TabItem  = props =>{
    const {tabItemDetails, imageTab} = props 
    const {thumbnailUrl, id} = tabItemDetails 
    
    const onClickImage = () => {
        imageTab(id)
    }
    
    return(
        <li className="tab-item">
            <button className="tab-button" type="button" onClick={onClickImage}>
                <img src={thumbnailUrl} alt="thumbnail" className="thumbnail-image"/>
            </button>
        </li>
    )
}

export default TabItem