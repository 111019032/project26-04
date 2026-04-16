import './intro.css'
import { Link } from "react-router-dom";
function intro5() {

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
                <img className="picture" src="images/image5.jpg" />

            </div>
            <div className="right">
                <div className="words">
                  <div className="words1"> @tim_alabama_boy</div>
                    <div className="words2">紀律狂人：</div>
                    <div className="words2">提姆 · 庫克 Tim Cook</div>
                    <div className="words3">
                        凌晨四點的阿拉巴馬州真的很安靜。送完這份報紙後，我還得去藥局打工。雖然很累，但這種掌握時間的感覺真好。
                        一張被露水打濕的腳踏車坐墊，配文：「今天的報紙量特別多，得加快速度了。
                    </div>
                    <div className="words4">  #紀律人生 #最勤奮的送報童 #早起的鳥兒有蟲吃 #打工生活</div>
                </div>
            </div>
        </div> 
      
      
    </>
  )
}

export default intro5;