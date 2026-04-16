import './home.css'
import { Link } from "react-router-dom";


function home() {
  

  return (
    <>
      
      <div className="header">
      <Link to="/" className="no-link-style">
        <h2>成功者的天空</h2>
        <h2>分析那不平凡的十二歲</h2>
      </Link>    
      </div>


      <div className="bodypart">
        <div className='sectiontitleroot'>
          <div className="line"></div>
          <div className='sectiontitle'>
            <h3>研究成果</h3>
          </div>
          <div className="line"></div>
        </div>
        
        <div className='container'>
          <div className='square'>
            <Link to="/intro1" className="no-link-style">
              <img className='img' src="images/image1.jpg" />
           
             <div className='sen1'>AI教父</div>
             <div className='sen2'>黃仁勳 Jensen Huang</div>
            </Link>
             <div className='sen3'>
              <a 
                href="https://www.instagram.com/nvidia/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="ig-link"
              >
                @jensen_the_cleanser
              </a>
            </div>
          </div>
          <div className='square'>
            <Link to="/intro2" className="no-link-style">
            <img className='img' src="images/image2.jpg"></img>
             <div className='sen1'>科技冒險家</div>
             <div className='sen2'>伊隆馬斯克 Elon Musk</div>
             </Link>
             <div className='sen3'>
              <a 
                href="https://reurl.cc/ovrAxQ" 
                target="_blank" 
                rel="noopener noreferrer"
                className="ig-link"
              >
                @elon_pre_musk
              </a>
            </div>
          </div>
          <div className='square'>
            <Link to="/intro3" className="no-link-style">
            <img className='img' src="images/image3.jpg"></img>
             <div className='sen1'>軟體先驅</div>
             <div className='sen2'>比爾蓋茲 Bill Gates</div>
             </Link>
             <div className='sen3'>
              <a 
                href="https://reurl.cc/O6Gn0R" 
                target="_blank" 
                rel="noopener noreferrer"
                className="ig-link"
              >
                @bill_the_coder
              </a>
            </div>
          </div>
          <div className='square'>
            <Link to="/intro4" className="no-link-style">
            <img className='img' src="images/image4.jpg"></img>
             <div className='sen1'>星宇掌舵</div>
             <div className='sen2'>張國煒 K.W. Chang</div>
             </Link>
             <div className='sen3'>
              <a 
                href="https://www.instagram.com/popular/張國煒/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="ig-link"
              >
                @starlux_kid
              </a>
            </div>
          </div>
          <div className='square'>
            <Link to="/intro5" className="no-link-style">
            <img className='img' src="images/image5.jpg"></img>
             <div className='sen1'>紀律狂人</div>
             <div className='sen2'>提姆庫克 Tim Cook</div>
             </Link>
             <div className='sen3'>
              <a 
                href="https://www.instagram.com/popular/tim-cook/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="ig-link"
              >
                @tim_alabama_boy
              </a>
            </div>
          </div>
          
        </div>
       
      </div>  
      <div className='footer'>

      </div>
      


      
    </>
  )
}

export default home;
