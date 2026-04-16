// <!DOCTYPE html>
// <html>

// <head>
    
//     <meta charset="utf-8">
//     <title>test123</title>
//     <style>
        
//         .header{
//           /*間隙*/
//             padding: 15px;
//             margin-bottom: 2%;
            
//             border-bottom: 1px solid #e0e0e0; 
          
//             box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
//         }
//         .header h2 {

//             font-weight: bold; 
//             text-align: center;
//         }
//         /*.bodypart{
//             display:block;
//             padding-left: 5%;
//             padding-right: 5%;
//         }*/
//         .content{
            
//           display: flex;
//             /*間隙*/
//             padding-left: 5%;
//             padding-right: 5%;
//             padding-bottom: 2em;
//         }
//         .left{
//             width:50%;
//         }
//         .right {
    
//             width: 50%;
//            display: flex;              
//             flex-direction: column;    
//             justify-content: center;    
//             align-items: center;             
//         }
//         .picture{
//             width:100%;
//             height: auto;
//         }

//         .right {
//             width: 50%;
//             display: flex;
//             justify-content: center;   /* 水平置中整組 */
//             align-items: center;       /* 垂直置中整組 */
//         }

//         .words {
//             display: flex;
//             flex-direction: column;    /* 垂直排列 */
//             gap: 23px;                 /* 每段文字間距 */
//             align-items: center;       /* 文字水平置中 */
//             width: 60%;
//         }

//         .words1 {
//             font-size: 13px;
//         }

//         .words2 {
//             font-size: 42px;
//         }

//         .words3 {
//             font-size: 17px;
//         }

//         .words4 {
//             font-size: 12px;
//         }


//     </style>
// </head>

// <body>



// </body>
// </html>



import './intro.css'
import { Link } from "react-router-dom";
function intro1() {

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
                <img className="picture" src="images/image1.jpg" />

            </div>
            <div className="right">
                <div className="words">
                  <div className="words1">@jensen_the_cleanser</div>
                    <div className="words2">AI 教父：</div>
                    <div className="words2">黃仁勳 Jensen Huang</div>
                    <div className="words3">來到美國寄宿學校的第一週，老師分派給我的任務是『洗廁所』。
                        雖然味道不太好聞，但我決定要把每一片瓷磚都刷得跟晶片一樣亮。
                        洗廁所也是一種修行，看誰刷得比較乾淨！</div>
                    <div className="words4">#磨練韌性 #洗廁所教我的事 #肯塔基日常 #永不放棄</div>
                </div>
            </div>
        </div> 
      
      


      
    </>
  )
}

export default intro1;
