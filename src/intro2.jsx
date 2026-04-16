import './intro.css'
import { Link } from "react-router-dom";
function intro2() {
  //const [count, setCount] = useState(0)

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
                <img className="picture" src="images/image2.jpg" />

            </div>
            <div className="right">
                <div className="words">
                  <div className="words1">@elon_pre_mars</div>
                    <div className="words2">科技冒險家：</div>
                    <div className="words2">伊隆 · 馬斯克 Elon Musk</div>
                    <div className="words3">
                        終於完成了！這是我寫的第一款太空遊戲《Blastar》。雖然畫面有點簡陋，但我剛把它賣了 500 美元！這算是我人生第一桶金嗎？
                         拍下密密麻麻的程式碼草稿，配文：「自學寫程式真的會讓人瘋掉，但我好像找到通往火星的路了。
                    </div>
                    <div className="words4"> #12歲的夢想 #自學寫程式 #火星計畫起點 #Blastar</div>
                </div>
            </div>
        </div> 
      
      


      
    </>
  )
}

export default intro2;