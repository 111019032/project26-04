import './intro.css'
import { Link } from "react-router-dom";
function intro4() {

  return (
    <>

        <div className="header">
            <Link to="/" className='no-link-style'>
            <h2>成功者的天空</h2>
            <h2>分析那不平凡的十二歲</h2>
            </Link>
        </div>

    
        <div className="content">
            <div className="left">
                <img className="picture" src="images/image4.jpg" />

            </div>
            <div className="right">
                <div className="words">
                  <div className="words1">@starlux_kid</div>
                    <div className="words2">星宇掌舵：</div>
                    <div className="words2">張國煒 K.W. Chang</div>
                    <div className="words3">
                        今天又在研究收音機的內部構造了。爸爸問我為什麼要把機器拆散？因為我一定要搞清楚它是怎麼運作的。總有一天，我要拆的東西會更大——比如波音飛機。
                        桌面上鋪滿的零件零件圖，配文：「螺絲起子是我的好朋友，機械結構真的太迷人了。
                    </div>
                    <div className="words4">  #飛機狂人 #機械控的日常 #偷偷拆東西 #我的藍天夢</div>
                </div>
            </div>
        </div> 
      
      


      
    </>
  )
}

export default intro4;