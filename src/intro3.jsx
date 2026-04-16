import './intro.css'
import { Link } from "react-router-dom";
function intro3() {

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
                <img className="picture" src="images/image3.jpg" />

            </div>
            <div className="right">
                <div className="words">
                  <div className="words1">@bill_the_coder</div>
                    <div className="words2">軟體先驅：</div>
                    <div className="words2">比爾 · 蓋茲 Bill Gates</div>
                    <div className="words3">
                        湖濱中學這台新電腦簡直是奇蹟！我跟同學剛寫了一個『井字遊戲』程式。只要輸入指令，機器就會照著我的話做，這比什麼都好玩。
                        錄下電腦終端機螢幕閃爍的畫面，配文：「我可以在這裡待上一整天，誰都別想叫我回家。
                    </div>
                    <div className="words4">  #程式初體驗 #改變世界的開始 #湖濱中學 #電腦狂熱</div>
                </div>
            </div>
        </div> 
      
      


      
    </>
  )
}

export default intro3;